INSERT INTO roles (role_name)
VALUES 
  ('admin'),
  ('organizer'),
  ('judge'),
  ('participant');

-- Memasukkan data awal (seed) ke tabel events
-- 1. Buat data paket (package) nomor 1 dulu
-- (Kita ubah upload_format jadi 'all' sesuai kunci jawaban!)
INSERT INTO packages (package_name, price, max_competitions, max_participants, max_stages, upload_format) 
VALUES ('Paket Standar', 0, 5, 100, 3, 'all');

-- 2. Buat data penyelenggara (organizer) nomor 1 dulu
INSERT INTO organizers (organization_name, organization_description, pic_name) 
VALUES ('Panitia ARKA Polines', 'Panitia resmi penyelenggara Arena Karya', 'Zidane');

-- 3. Baru kita buat event-nya (anaknya)!
INSERT INTO events (event_name, description, year, poster, organizer_id, package_id, start_date, end_date)
VALUES 
  ('Hackathon Nasional Polines 2026', 'Kompetisi coding terbesar untuk mahasiswa tingkat nasional.', 2026, '/hackathon.png', 1, 1, '2026-06-01', '2026-06-02'),
  ('Seminar AI & IoT ARKA', 'Membahas pemanfaatan ESP32 dan Machine Learning di era modern.', 2026, '/seminar.png', 1, 1, '2026-06-15', '2026-06-16'),
  ('Workshop Flutter UI/UX', 'Belajar membuat tampilan aplikasi mobile yang responsif dan menarik.', 2026, '/workshop.png', 1, 1, '2026-06-20', '2026-06-21');