-- Phase 1: Database & Data Modeling
-- This script runs automatically the FIRST time the Postgres container starts.

-- TODO (Your Task): Design and create the tables for the K-pop Evaluator!

-- 1. Create a `trainees` table. 
-- What columns do we need? (e.g., id, stage_name, real_name, agency, debut_status, created_at)
-- Hint: Use SERIAL PRIMARY KEY for the ID.

-- CREATE TABLE trainees (
--   ...
-- );

CREATE TABLE trainees (
    id SERIAL PRIMARY KEY,
    stage_name VARCHAR(50),
    real_name VARCHAR(50),
    agency TEXT,
    debut_status BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP
);

-- 2. Create a `performances` table.
-- What columns do we need? (e.g., id, trainee_id, song_title, score, vocal_stamina_score, pitch_accuracy_score, notes, evaluation_date)
-- Hint: How do we link this to the `trainees` table? (Use a FOREIGN KEY).

-- CREATE TABLE performances (
--   ...
-- );

CREATE TABLE performances (
    id SERIAL PRIMARY KEY,
    trainee_id INT,
    song_title TEXT,
    score INT, 
    vocal_stamina_score INT,
    pitch_accuracy_score INT,
    notes TEXT,
    evaluation_date DATE,

    FOREIGN KEY (trainee_id) REFERENCES trainees(id)
);

-- 3. (Optional but recommended) Insert some seed data!
-- Add a few mock trainees and some evaluation scores so we have data to play with when we build the API.

-- INSERT INTO trainees (...) VALUES (...);
-- INSERT INTO performances (...) VALUES (...);

INSERT INTO trainees (stage_name, real_name, agency) VALUEs ('BABADOOK', 'Greg', 'VCstartupcapitalfundunlimited');
INSERT INTO performances (song_title, evaluation_date, trainee_id) VALUES ('story of death i see you', '9696-06-06', 1);
