-- Add Student ID and Photo to participant_education
ALTER TABLE public.participant_education
ADD COLUMN student_id VARCHAR(50) NOT NULL UNIQUE,
ADD COLUMN student_id_photo TEXT;