-- ============================================================
-- ARENA KARYA - SQL Schema for Supabase/PostgreSQL
-- Converted from DBML v4
-- ============================================================

-- Enable UUID extension (opsional, kita pakai SERIAL/int)
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─────────────────────────────────────────────────────────────
-- [1] ROLES & USERS
-- ─────────────────────────────────────────────────────────────

CREATE TABLE roles (
  role_id   SERIAL PRIMARY KEY,
  role_name VARCHAR(15) NOT NULL
);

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

-- ─────────────────────────────────────────────────────────────
-- [2] PESERTA
-- ─────────────────────────────────────────────────────────────

CREATE TABLE participants (
  participant_id SERIAL PRIMARY KEY,
  user_id        INT UNIQUE NOT NULL REFERENCES users(user_id),
  city           VARCHAR(50),
  created_at     TIMESTAMP DEFAULT now()
);

CREATE TYPE education_level_enum AS ENUM (
  'elementary_school', 'middle_school', 'high_school', 'college'
);

CREATE TABLE participant_education (
  id_education     SERIAL PRIMARY KEY,
  participant_id   INT UNIQUE NOT NULL REFERENCES participants(participant_id),
  education_level  education_level_enum NOT NULL,
  institution_name VARCHAR(150) NOT NULL,
  province         VARCHAR(50) NOT NULL,
  regency          VARCHAR(50) NOT NULL,
  district         VARCHAR(50) NOT NULL,
  school_address   TEXT NOT NULL,
  supervisor_name  VARCHAR(100),
  supervisor_phone VARCHAR(20),
  created_at       TIMESTAMP DEFAULT now(),
  updated_at       TIMESTAMP
);

-- ─────────────────────────────────────────────────────────────
-- [3] JURI
-- ─────────────────────────────────────────────────────────────

CREATE TABLE judges (
  judge_id    SERIAL PRIMARY KEY,
  user_id     INT UNIQUE NOT NULL REFERENCES users(user_id),
  bio         TEXT,
  speciality  TEXT,
  institution VARCHAR(150),
  created_at  TIMESTAMP DEFAULT now()
);

-- ─────────────────────────────────────────────────────────────
-- [4] PAKET
-- ─────────────────────────────────────────────────────────────

CREATE TYPE upload_format_enum AS ENUM ('doc_img', 'doc_img_vid', 'all');

CREATE TABLE packages (
  package_id       SERIAL PRIMARY KEY,
  package_name     VARCHAR(50) NOT NULL,
  price            DECIMAL(12,2) NOT NULL,
  max_competitions INT NOT NULL,
  max_participants INT NOT NULL,
  max_stages       INT,
  upload_format    upload_format_enum NOT NULL,
  description      TEXT,
  is_active        BOOLEAN DEFAULT true,
  created_at       TIMESTAMP DEFAULT now()
);

-- ─────────────────────────────────────────────────────────────
-- [5] PENYELENGGARA
-- ─────────────────────────────────────────────────────────────

CREATE TYPE organizer_status_enum AS ENUM ('pending', 'active', 'inactive', 'blocked');

CREATE TABLE organizers (
  organizer_id             SERIAL PRIMARY KEY,
  user_id                  INT UNIQUE NOT NULL REFERENCES users(user_id),
  organization_name        VARCHAR(100) NOT NULL,
  organization_description TEXT,
  pic_name                 VARCHAR(50) NOT NULL,
  pic_phone                VARCHAR(20) NOT NULL,
  address                  TEXT,
  website                  VARCHAR(255),
  logo                     VARCHAR(255),
  status                   organizer_status_enum DEFAULT 'pending',
  created_at               TIMESTAMP DEFAULT now(),
  updated_at               TIMESTAMP
);

-- ─────────────────────────────────────────────────────────────
-- [6] EVENT
-- ─────────────────────────────────────────────────────────────

CREATE TYPE event_status_enum AS ENUM ('draft', 'queue', 'active', 'end', 'cancelled');

CREATE TABLE events (
  event_id        SERIAL PRIMARY KEY,
  organizer_id    INT NOT NULL REFERENCES organizers(organizer_id),
  package_id      INT NOT NULL REFERENCES packages(package_id),
  event_name      VARCHAR(50) NOT NULL,
  year            INT NOT NULL,
  description     TEXT,
  poster          VARCHAR(255),
  start_date      DATE NOT NULL,
  end_date        DATE NOT NULL,
  location        TEXT,
  status          event_status_enum DEFAULT 'draft',
  allow_multi_comp BOOLEAN DEFAULT false,
  created_at      TIMESTAMP DEFAULT now(),
  updated_at      TIMESTAMP
);

-- ─────────────────────────────────────────────────────────────
-- [7] LOMBA
-- ─────────────────────────────────────────────────────────────

CREATE TYPE competition_type_enum AS ENUM ('team', 'individu');
CREATE TYPE competition_status_enum AS ENUM ('draft', 'active', 'end', 'cancelled');

CREATE TABLE competitions (
  competition_id  SERIAL PRIMARY KEY,
  event_id        INT NOT NULL REFERENCES events(event_id),
  competition_name VARCHAR(50) NOT NULL,
  description     TEXT,
  rule_text       TEXT,
  guidebook_url   VARCHAR(255),
  type            competition_type_enum NOT NULL,
  max_teams       INT,
  team_size_min   INT,
  team_size_max   INT,
  max_participants INT,
  price           DECIMAL(12,2) DEFAULT 0,
  status          competition_status_enum DEFAULT 'draft',
  created_at      TIMESTAMP DEFAULT now(),
  updated_at      TIMESTAMP
);

-- ─────────────────────────────────────────────────────────────
-- [8] PACKAGE PAYMENTS (Penyelenggara → Admin)
-- ─────────────────────────────────────────────────────────────

CREATE TYPE payment_status_enum AS ENUM ('pending', 'verified', 'rejected');

CREATE TABLE package_payments (
  payment_id    SERIAL PRIMARY KEY,
  organizer_id  INT NOT NULL REFERENCES organizers(organizer_id),
  event_id      INT NOT NULL REFERENCES events(event_id),
  package_id    INT NOT NULL REFERENCES packages(package_id),
  amount        DECIMAL(12,2) NOT NULL,
  proof_image   VARCHAR(255) NOT NULL,
  status        payment_status_enum DEFAULT 'pending',
  verified_by   INT REFERENCES users(user_id),
  notes         TEXT,
  created_at    TIMESTAMP DEFAULT now(),
  verified_at   TIMESTAMP
);

-- ─────────────────────────────────────────────────────────────
-- [9] TAHAPAN LOMBA
-- ─────────────────────────────────────────────────────────────

CREATE TYPE stage_status_enum AS ENUM ('not_started', 'ongoing', 'completed');

CREATE TABLE stages (
  stage_id       SERIAL PRIMARY KEY,
  competition_id INT NOT NULL REFERENCES competitions(competition_id),
  stage_name     VARCHAR(50) NOT NULL,
  "order"        INT NOT NULL,
  max_qualified  INT,
  start_date     DATE,
  end_date       DATE,
  status         stage_status_enum DEFAULT 'not_started',
  created_at     TIMESTAMP DEFAULT now()
);

-- ─────────────────────────────────────────────────────────────
-- [10] KRITERIA PENILAIAN
-- ─────────────────────────────────────────────────────────────

CREATE TABLE evaluation_criteria (
  criteria_id SERIAL PRIMARY KEY,
  stage_id    INT NOT NULL REFERENCES stages(stage_id),
  name        VARCHAR(50) NOT NULL,
  weight      DECIMAL(5,2) NOT NULL,
  min_score   DECIMAL(5,2) DEFAULT 0,
  max_score   DECIMAL(5,2) DEFAULT 100,
  description TEXT,
  created_at  TIMESTAMP DEFAULT now()
);

-- ─────────────────────────────────────────────────────────────
-- [11] UNDANGAN & ASSIGNMENT JURI
-- ─────────────────────────────────────────────────────────────

CREATE TYPE invitation_status_enum AS ENUM ('pending', 'accepted', 'rejected');

CREATE TABLE judge_invitations (
  invitation_id  SERIAL PRIMARY KEY,
  competition_id INT NOT NULL REFERENCES competitions(competition_id),
  judge_id       INT NOT NULL REFERENCES judges(judge_id),
  status         invitation_status_enum DEFAULT 'pending',
  pesan_undangan TEXT,
  responded_at   TIMESTAMP,
  created_at     TIMESTAMP DEFAULT now(),
  CONSTRAINT uk_judge_per_competition UNIQUE (competition_id, judge_id)
);

CREATE TABLE judge_assignments (
  assignment_id SERIAL PRIMARY KEY,
  judge_id      INT NOT NULL REFERENCES judges(judge_id),
  stage_id      INT NOT NULL REFERENCES stages(stage_id),
  created_at    TIMESTAMP DEFAULT now(),
  CONSTRAINT uk_judge_per_stage UNIQUE (judge_id, stage_id)
);

-- ─────────────────────────────────────────────────────────────
-- [12] KATEGORI JUARA
-- ─────────────────────────────────────────────────────────────

CREATE TABLE award_categories (
  category_id   SERIAL PRIMARY KEY,
  organizer_id  INT NOT NULL REFERENCES organizers(organizer_id),
  category_name VARCHAR(20) NOT NULL,
  "order"       INT DEFAULT 1,
  description   TEXT,
  created_at    TIMESTAMP DEFAULT now()
);

-- ─────────────────────────────────────────────────────────────
-- [13] PENDAFTARAN PESERTA (ENTRIES)
-- ─────────────────────────────────────────────────────────────

CREATE TYPE entry_type_enum AS ENUM ('individu', 'tim');

CREATE TABLE entries (
  entry_id       SERIAL PRIMARY KEY,
  competition_id INT NOT NULL REFERENCES competitions(competition_id),
  leader_id      INT NOT NULL REFERENCES participants(participant_id),
  entry_type     entry_type_enum NOT NULL,
  entry_name     VARCHAR(50) NOT NULL,
  created_at     TIMESTAMP DEFAULT now(),
  CONSTRAINT uk_entry_per_competition UNIQUE (competition_id, leader_id)
);

CREATE TABLE member_invitations (
  invitation_id  SERIAL PRIMARY KEY,
  entry_id       INT NOT NULL REFERENCES entries(entry_id),
  participant_id INT NOT NULL REFERENCES participants(participant_id),
  status         invitation_status_enum DEFAULT 'pending',
  created_at     TIMESTAMP DEFAULT now()
);

CREATE TYPE entry_member_role_enum AS ENUM ('leader', 'member');

CREATE TABLE entry_members (
  member_id      SERIAL PRIMARY KEY,
  entry_id       INT NOT NULL REFERENCES entries(entry_id),
  participant_id INT NOT NULL REFERENCES participants(participant_id),
  role           entry_member_role_enum DEFAULT 'member',
  joined_at      TIMESTAMP DEFAULT now(),
  CONSTRAINT uk_entry_participant UNIQUE (entry_id, participant_id)
);

-- ─────────────────────────────────────────────────────────────
-- [14] TAHAPAN PESERTA
-- ─────────────────────────────────────────────────────────────

CREATE TYPE qualification_status_enum AS ENUM ('pending', 'qualified', 'eliminated');

CREATE TABLE stage_participants (
  stage_participant_id SERIAL PRIMARY KEY,
  stage_id             INT NOT NULL REFERENCES stages(stage_id),
  entry_id             INT REFERENCES entries(entry_id),
  final_score          DECIMAL(5,2),
  qualification_status qualification_status_enum DEFAULT 'pending',
  decided_by           INT REFERENCES judges(judge_id),
  rank_potition        INT,
  judge_notes          TEXT,
  entered_at           TIMESTAMP DEFAULT now(),
  CONSTRAINT uk_stage_entry UNIQUE (stage_id, entry_id)
);

-- ─────────────────────────────────────────────────────────────
-- [15] PEMBAYARAN PESERTA
-- ─────────────────────────────────────────────────────────────

CREATE TYPE entry_payment_status_enum AS ENUM ('pending', 'terverifikasi', 'ditolak');

CREATE TABLE entry_payments (
  payment_id    SERIAL PRIMARY KEY,
  competition_id INT NOT NULL REFERENCES competitions(competition_id),
  entry_id       INT REFERENCES entries(entry_id),
  amount         DECIMAL(12,2) NOT NULL,
  proof_image    VARCHAR(255) NOT NULL,
  status         entry_payment_status_enum DEFAULT 'pending',
  verified_by    INT REFERENCES organizers(organizer_id),
  notes          TEXT,
  created_at     TIMESTAMP DEFAULT now(),
  verified_at    TIMESTAMP
);

-- ─────────────────────────────────────────────────────────────
-- [16] KARYA / SUBMISSION
-- ─────────────────────────────────────────────────────────────

CREATE TABLE submissions (
  submission_id SERIAL PRIMARY KEY,
  stage_id      INT NOT NULL REFERENCES stages(stage_id),
  entry_id      INT REFERENCES entries(entry_id),
  title         VARCHAR(50) NOT NULL,
  description   TEXT,
  file_url      VARCHAR(255),
  uploaded_at   TIMESTAMP DEFAULT now(),
  updated_at    TIMESTAMP
);

-- ─────────────────────────────────────────────────────────────
-- [17] PENILAIAN JURI
-- ─────────────────────────────────────────────────────────────

CREATE TABLE evaluations (
  evaluation_id SERIAL PRIMARY KEY,
  submission_id INT NOT NULL REFERENCES submissions(submission_id),
  judge_id      INT NOT NULL REFERENCES judges(judge_id),
  criteria_id   INT NOT NULL REFERENCES evaluation_criteria(criteria_id),
  score         DECIMAL(5,2) NOT NULL,
  notes         TEXT,
  created_at    TIMESTAMP DEFAULT now(),
  CONSTRAINT uk_eval_per_submission_judge_criteria UNIQUE (submission_id, judge_id, criteria_id)
);

-- ─────────────────────────────────────────────────────────────
-- [18] JUARA / PEMENANG
-- ─────────────────────────────────────────────────────────────

CREATE TABLE awards (
  award_id    SERIAL PRIMARY KEY,
  category_id INT NOT NULL REFERENCES award_categories(category_id),
  entry_id    INT REFERENCES entries(entry_id),
  decided_by  INT NOT NULL REFERENCES judges(judge_id),
  notes       TEXT,
  created_at  TIMESTAMP DEFAULT now(),
  CONSTRAINT uk_award_per_entry UNIQUE (category_id, entry_id)
);

-- ─────────────────────────────────────────────────────────────
-- SEED DATA: Default roles
-- ─────────────────────────────────────────────────────────────
INSERT INTO roles (role_name) VALUES ('admin'), ('organizer'), ('judge'), ('participant');
