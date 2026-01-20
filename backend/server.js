const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const dbConfig = process.env.DATABASE_URL
  ? {
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  }
  : {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD ? String(process.env.DB_PASSWORD) : undefined,
    port: process.env.DB_PORT || 5432,
  };

console.log('DB Config:', {
  ...dbConfig,
  password: dbConfig.password ? '****' : (dbConfig.connectionString ? 'Checking Connection String...' : 'UNDEFINED')
});

const pool = new Pool(dbConfig);

pool.connect((err, client, release) => {
  if (err) {
    return console.error('Error acquiring client', err.stack);
  }
  console.log('Connected to PostgreSQL database');
  release();
});

// Import Routes
const routes = require('./routes');
app.use('/api', routes(pool));

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
