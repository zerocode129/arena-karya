CREATE TABLE users (
  user_id       SERIAL PRIMARY KEY,
  role_id       INT NOT NULL REFERENCES roles(role_id),
  username      VARCHAR(50) NOT NULL,
  email         VARCHAR(255) UNIQUE NOT NULL,
  password      VARCHAR(255) NOT NULL,
  profile_image VARCHAR(255),
  phone         VARCHAR(20),
  created_at    TIMESTAMP DEFAULT now(),
  updated_at    TIMESTAMP
);