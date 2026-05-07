CREATE TABLE package_payments (
  payment_id    SERIAL PRIMARY KEY,
  organizer_id  INT NOT NULL REFERENCES organizers(organizer_id),
  event_id      INT NOT NULL REFERENCES events(event_id),
  package_id    INT NOT NULL REFERENCES packages(package_id),
  amount        DECIMAL(12,2) NOT NULL,
  proof_image   VARCHAR(255) NOT NULL,
  status        payment_status_enum DEFAULT 'pending',
  profile_id    UUID UNIQUE REFERENCES profiles(id),
  notes         TEXT,
  created_at    TIMESTAMP DEFAULT now(),
  verified_at   TIMESTAMP
);