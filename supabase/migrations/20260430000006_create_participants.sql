CREATE TABLE participants (
  participant_id SERIAL PRIMARY KEY,
  profile_id     UUID UNIQUE NOT NULL REFERENCES profiles(id),
  city           VARCHAR(50),
  created_at     TIMESTAMP DEFAULT now()
);