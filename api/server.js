const express = require('express');
const pool = require('./db');

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// --- ROUTES ---

// 1. READ (GET): Get all trainees
app.get('/trainees', async (req, res) => {
  try {
    // TODO (Your Task): Write the SQL query to select all trainees
    // const result = await pool.query('SELECT ...');
    
    // Send the rows back as JSON
    // res.json(result.rows);
    const result = await pool.query('SELECT * FROM trainees')

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 2. CREATE (POST): Add a new trainee
app.post('/trainees', async (req, res) => {
  try {
    const { stage_name, real_name, agency } = req.body;
    
    // TODO (Your Task): Write the SQL query to insert a new trainee.
    // Use parameterized queries (e.g., $1, $2, $3) to prevent SQL injection!
    // const result = await pool.query(
    //   'INSERT INTO trainees (stage_name, real_name, agency) VALUES ($1, $2, $3) RETURNING *',
    //   [stage_name, real_name, agency]
    // );

    const result = await pool.query(
      'INSERT INTO trainees (stage_name, real_name, agency) VALUES ($1, $2, $3) RETURNING *',
      [stage_name, real_name, agency]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 3. READ (GET): Get all performances for a specific trainee (using a JOIN!)
app.get('/trainees/:id/performances', async (req, res) => {
  try {
    const traineeId = req.params.id;

    // TODO (Your Task): Write a SQL query using a JOIN to get the trainee's info 
    // AND all their performances based on the traineeId parameter ($1).

    const result = await pool.query(
      'SELECT * FROM performances JOIN trainees ON performances.trainee_id = trainees.id WHERE trainees.id = $1',
      [traineeId]
    );
    
    res.json(result.rows)
    // res.json({ message: `GET performances for trainee ${traineeId} needs to be implemented!` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
