ALTER TABLE award_categories
ADD COLUMN competition_id INT NOT NULL REFERENCES competitions(competition_id) ON DELETE CASCADE;
