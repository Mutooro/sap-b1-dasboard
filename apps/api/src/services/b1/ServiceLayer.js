const axios = require('axios');
const https = require('https');
const b1Config = require('../../config/b1');

/**
 * SAP B1 Service Layer Client
 * Handles authentication, session management, and CRUD operations.
 *
 * NOTE: Uses a shared service-account session (one B1 session for all dashboard users).
 * This is intentional for a read-heavy dashboard. All writes are audited via the
 * dashboard's own JWT user identity in application logs.
 *
 * HANA / private-cloud note: rejectUnauthorized is false because the Proxmox server
 * uses a self-signed certificate on port 50000. This is acceptable on a VPN-only
 * private network. To use a verified cert instead, set B1_VERIFY_SSL=true and
 * install the SAP cert via NODE_EXTRA_CA_CERTS.
 */

const httpsAgent = new https.Agent({
  rejectUnauthorized: process.env.B1_VERIFY_SSL === 'true',
});

// SAP B1 session expires after 30 min of inactivity — use 28 min safety margin
const SESSION_TTL_MS = 28 * 60 * 1000;

class ServiceLayer {
  constructor() {
    this.client = axios.create({
      baseURL: b1Config.baseURL,
      timeout: b1Config.timeout,
      httpsAgent,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });
    this.sessionId = null;
    this.routeId = null;
    this.lastActivity = null;
  }

  /**
   * Authenticate with SAP B1 Service Layer
   */
  async login() {
    try {
      const { data } = await this.client.post('/Login', {
        CompanyDB: b1Config.companyDB,
        UserName: b1Config.credentials.username,
        Password: b1Config.credentials.password,
      });

      this.sessionId = data.SessionId;
      this.routeId = data.RouteId || data.routeId || '.node1';
      this.lastActivity = Date.now();

      // Set session cookie for subsequent requests
      this.client.defaults.headers.Cookie = `B1SESSION=${this.sessionId}; ROUTEID=${this.routeId}`;

      console.log(`✅ B1 Login successful — Session: ${this.sessionId.substring(0, 8)}...`);
      return data;
    } catch (error) {
      console.error('❌ B1 Login failed:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Logout and destroy session
   */
  async logout() {
    if (!this.sessionId) return;
    try {
      await this.client.post('/Logout');
      console.log('✅ B1 Logout successful');
    } catch (error) {
      console.warn('⚠ B1 Logout warning:', error.message);
    } finally {
      this._clearSession();
    }
  }

  _clearSession() {
    this.sessionId = null;
    this.routeId = null;
    this.lastActivity = null;
    this.client.defaults.headers.Cookie = '';
  }

  /**
   * Check if session is active AND not expired by TTL
   */
  isAuthenticated() {
    if (!this.sessionId || this.lastActivity === null) return false;
    return (Date.now() - this.lastActivity) < SESSION_TTL_MS;
  }

  /**
   * Refresh session activity timestamp
   */
  touch() {
    this.lastActivity = Date.now();
  }

  /**
   * Generic GET request with OData support
   */
  async get(entity, params = {}) {
    this.touch();
    const { data } = await this.client.get(`/${entity}`, { params });
    return data;
  }

  /**
   * Generic POST request (Create)
   */
  async post(entity, body) {
    this.touch();
    const { data } = await this.client.post(`/${entity}`, body);
    return data;
  }

  /**
   * Generic PATCH request (Update)
   */
  async patch(entity, id, body) {
    this.touch();
    const { data } = await this.client.patch(`/${entity}(${id})`, body);
    return data;
  }

  /**
   * Generic DELETE request
   */
  async delete(entity, id) {
    this.touch();
    const { data } = await this.client.delete(`/${entity}(${id})`);
    return data;
  }

  /**
   * Get a count without fetching data (HANA SL v2 supports /$count path)
   */
  async count(entity, filter = '') {
    this.touch();
    const params = filter ? { $filter: filter } : {};
    const { data } = await this.client.get(`/${entity}/$count`, { params });
    // $count returns a plain integer text response
    return typeof data === 'number' ? data : parseInt(data, 10);
  }
}

// Singleton service-account session instance
const b1Service = new ServiceLayer();

module.exports = { ServiceLayer, b1Service };
