const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const { validate } = require('./config/env');
const routes = require('./routes');
const authRoutes = require('./routes/auth');
const { errorHandler } = require('./middleware/errorHandler');
const { sessionRefreshJob } = require('./jobs/sessionRefresh');

// Validate required environment variables before starting
validate();

const app = express();
const PORT = process.env.PORT || 3001;

// --- Security Middleware ---
app.use(helmet());

// Restrict CORS to known origins
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map((o) => o.trim())
  : ['http://localhost:5173', 'http://localhost:3000'];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server (no origin) and configured origins
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS: origin ${origin} not allowed`));
      }
    },
    credentials: true,
  })
);

app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Health Check (public) ---
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV,
  });
});

// --- Auth Routes (public — no JWT required) ---
app.use('/api/auth', authRoutes);

// --- Protected API Routes (require JWT + B1 session) ---
app.use('/api', routes);

// --- 404 handler ---
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// --- Global Error Handler ---
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ SAP B1 API running on port ${PORT}`);
  console.log(`✅ Environment: ${process.env.NODE_ENV}`);
  console.log(`✅ CORS allowed origins: ${allowedOrigins.join(', ')}`);

  // Start session keep-alive job
  sessionRefreshJob.start();
});

module.exports = app;
