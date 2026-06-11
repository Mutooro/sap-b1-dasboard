/**
 * SAP B1 Service Layer Configuration
 */
module.exports = {
  baseURL: process.env.B1_SL_URL,
  companyDB: process.env.B1_COMPANY_DB,
  credentials: {
    username: process.env.B1_USER,
    password: process.env.B1_PASSWORD,
  },
  timeout: 30000,
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
};
