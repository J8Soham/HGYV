const { Pool } = require('pg');

// This sets up a connection pool to our PostgreSQL database
// running in the Docker container.
const pool = new Pool({
  user: 'kpop_admin',
  host: 'localhost', // Since we are running the API on our Mac, we connect to localhost:5432 where Docker exposed it
  database: 'kpop_evaluator',
  password: 'supersecretpassword',
  port: 5432,
});

module.exports = pool;
