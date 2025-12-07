// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { pool } = require('./config/db');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' })); // allow reasonably large base64 images
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes (keep same API mounts as before)
app.use('/api/admin', require('./routes/admin'));
app.use('/api/admin', require('./routes/adminEmployees')); // admin -> employees list / add
app.use('/api/employee', require('./routes/employee'));
app.use('/api', require('./routes/attendance'));
app.use('/api', require('./routes/auth')); // forgot/reset

// Basic health endpoint
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Simple error handler (fallback)
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    // test DB connectivity
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    console.log('✅ MySQL Connected');

    const server = app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });

    // graceful shutdown
    const shutdown = async () => {
      console.log('Shutting down...');
      server.close(() => {
        pool.end().then(() => {
          console.log('DB pool closed. Bye!');
          process.exit(0);
        });
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('❌ MySQL Connection Error:', err.message || err);
    process.exit(1);
  }
}

start();
