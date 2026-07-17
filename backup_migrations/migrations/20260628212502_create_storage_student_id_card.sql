-- Create Storage Bucket for student_id_cards
INSERT INTO storage.buckets (id, name, public)
VALUES ('student_id_cards', 'student_id_cards', true)
ON CONFLICT (id) DO NOTHING;