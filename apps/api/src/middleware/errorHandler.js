/**
 * Global Error Handler
 */
const errorHandler = (err, req, res, next) => {
  // Always log — include stack in development
  if (process.env.NODE_ENV !== 'production') {
    console.error('❌ Error:', err.stack || err.message);
  } else {
    console.error('❌ Error:', err.message);
  }

  // Axios errors from SAP B1 Service Layer
  if (err.response) {
    const status = err.response.status || 500;
    const b1Error = err.response.data?.error?.message?.value
      || err.response.data?.error?.message
      || err.message;
    return res.status(status).json({
      error: 'SAP B1 Error',
      message: b1Error,
      code: err.response.data?.error?.code,
    });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token' });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ error: 'Token expired, please log in again' });
  }

  if (err.message?.includes('CORS')) {
    return res.status(403).json({ error: err.message });
  }

  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
};

module.exports = { errorHandler };
