CREATE TABLE participants (
  participant_id SERIAL PRIMARY KEY,
  user_id        INT UNIQUE NOT NULL REFERENCES users(user_id),
  city           VARCHAR(50),
  created_at     TIMESTAMP DEFAULT now()
);