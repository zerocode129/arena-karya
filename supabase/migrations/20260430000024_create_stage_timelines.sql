CREATE TABLE stage_timelines (
  timeline_id SERIAL PRIMARY KEY,
  stage_id INT NOT NULL REFERENCES stages(stage_id),
  timeline_type timeline_type_enum NOT NULL,
  timeline_order INT NOT NULL,
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL
);