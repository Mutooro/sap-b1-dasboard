const { b1Service } = require('./ServiceLayer');

/**
 * B1 Authentication Service
 * Manages session lifecycle and reconnection
 */
class B1AuthService {
  constructor() {
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 3;
  }

  async ensureSession() {
    if (!b1Service.isAuthenticated()) {
      await this.connect();
    }
    return b1Service;
  }

  async connect() {
    try {
      await b1Service.login();
      this.reconnectAttempts = 0;
    } catch (error) {
      this.reconnectAttempts++;
      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        throw new Error('Max B1 reconnection attempts reached');
      }
      console.log(`\u26A0 Reconnect attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts}`);
      await new Promise((r) => setTimeout(r, 2000));
      return this.connect();
    }
  }

  async disconnect() {
    await b1Service.logout();
  }

  async refresh() {
    if (b1Service.isAuthenticated()) {
      await b1Service.logout();
    }
    await this.connect();
  }
}

module.exports = { B1AuthService: new B1AuthService() };
