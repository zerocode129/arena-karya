CREATE TABLE judges (
  judge_id    SERIAL PRIMARY KEY,
  user_id     INT UNIQUE NOT NULL REFERENCES users(user_id),
  bio         TEXT,
  speciality  TEXT,
  institution VARCHAR(150),
  created_at  TIMESTAMP DEFAULT now()
);