const { B1AuthService } = require('../services/b1/auth');

/**
 * Ensure B1 Service Layer session is active before handling request
 */
const ensureB1Session = async (req, res, next) => {
  try {
    await B1AuthService.ensureSession();
    next();
  } catch (error) {
    console.error('B1 Session Error:', error.message);
    res.status(503).json({ 
      error: 'SAP B1 Service Layer unavailable',
      message: error.message 
    });
  }
};

module.exports = { ensureB1Session };
