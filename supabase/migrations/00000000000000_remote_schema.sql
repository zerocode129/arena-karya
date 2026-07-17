


SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;


COMMENT ON SCHEMA "public" IS 'standard public schema';



CREATE EXTENSION IF NOT EXISTS "pg_stat_statements" WITH SCHEMA "extensions";






CREATE EXTENSION IF NOT EXISTS "pg_trgm" WITH SCHEMA "public";






CREATE EXTENSION IF NOT EXISTS "pgcrypto" WITH SCHEMA "extensions";






CREATE EXTENSION IF NOT EXISTS "supabase_vault" WITH SCHEMA "vault";






CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA "extensions";






CREATE TYPE "public"."assignment_status_enum" AS ENUM (
    'active',
    'completed',
    'cancelled'
);


ALTER TYPE "public"."assignment_status_enum" OWNER TO "postgres";


CREATE TYPE "public"."competition_status_enum" AS ENUM (
    'draft',
    'ready',
    'active',
    'end',
    'cancelled'
);


ALTER TYPE "public"."competition_status_enum" OWNER TO "postgres";


CREATE TYPE "public"."competition_type_enum" AS ENUM (
    'individual',
    'team'
);


ALTER TYPE "public"."competition_type_enum" OWNER TO "postgres";


CREATE TYPE "public"."country_enum" AS ENUM (
    'indonesia',
    'overseas'
);


ALTER TYPE "public"."country_enum" OWNER TO "postgres";


CREATE TYPE "public"."education_level_enum" AS ENUM (
    'elementary_school',
    'middle_school',
    'high_school',
    'college'
);


ALTER TYPE "public"."education_level_enum" OWNER TO "postgres";


CREATE TYPE "public"."entry_member_role_enum" AS ENUM (
    'leader',
    'member'
);


ALTER TYPE "public"."entry_member_role_enum" OWNER TO "postgres";


CREATE TYPE "public"."entry_payment_status_enum" AS ENUM (
    'pending',
    'success',
    'verified',
    'rejected'
);


ALTER TYPE "public"."entry_payment_status_enum" OWNER TO "postgres";


CREATE TYPE "public"."entry_type_enum" AS ENUM (
    'individual',
    'team'
);


ALTER TYPE "public"."entry_type_enum" OWNER TO "postgres";


CREATE TYPE "public"."event_status_enum" AS ENUM (
    'draft',
    'queue',
    'active',
    'end',
    'cancelled'
);


ALTER TYPE "public"."event_status_enum" OWNER TO "postgres";


CREATE TYPE "public"."invitation_status_enum" AS ENUM (
    'pending',
    'accepted',
    'rejected'
);


ALTER TYPE "public"."invitation_status_enum" OWNER TO "postgres";


CREATE TYPE "public"."judge_last_education_enum" AS ENUM (
    'diploma',
    'bachelor',
    'master',
    'phd'
);


ALTER TYPE "public"."judge_last_education_enum" OWNER TO "postgres";


CREATE TYPE "public"."organizer_status_enum" AS ENUM (
    'pending',
    'active',
    'inactive',
    'blocked'
);


ALTER TYPE "public"."organizer_status_enum" OWNER TO "postgres";


CREATE TYPE "public"."payment_status_enum" AS ENUM (
    'pending',
    'success',
    'verified',
    'rejected'
);


ALTER TYPE "public"."payment_status_enum" OWNER TO "postgres";


CREATE TYPE "public"."qualification_status_enum" AS ENUM (
    'pending',
    'qualified',
    'eliminated'
);


ALTER TYPE "public"."qualification_status_enum" OWNER TO "postgres";


CREATE TYPE "public"."stage_status_enum" AS ENUM (
    'not_started',
    'ongoing',
    'completed'
);


ALTER TYPE "public"."stage_status_enum" OWNER TO "postgres";


CREATE TYPE "public"."stage_type_enum" AS ENUM (
    'registration',
    'submission',
    'final'
);


ALTER TYPE "public"."stage_type_enum" OWNER TO "postgres";


CREATE TYPE "public"."timeline_type_enum" AS ENUM (
    'registration',
    'submission',
    'presentation',
    'judging',
    'announcement',
    'award'
);


ALTER TYPE "public"."timeline_type_enum" OWNER TO "postgres";


CREATE TYPE "public"."upload_format_enum" AS ENUM (
    'doc_img',
    'doc_img_vid',
    'all'
);


ALTER TYPE "public"."upload_format_enum" OWNER TO "postgres";


CREATE TYPE "public"."verification_status_enum" AS ENUM (
    'pending',
    'verified',
    'rejected'
);


ALTER TYPE "public"."verification_status_enum" OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."handle_new_user"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO 'public'
    AS $$
DECLARE
  role_text TEXT;
  role_id_val INT;
BEGIN
  role_text := TRIM(NEW.raw_user_meta_data->>'role');

  -- Hanya berikan role_id sesuai yang direquest. Jangan berikan role 1 (Admin) secara otomatis!
  IF role_text = 'organizer' THEN
    role_id_val := 2;
  ELSIF role_text = 'judge' THEN
    role_id_val := 3;
  ELSIF role_text = 'participant' THEN
    role_id_val := 4;
  ELSE
    RAISE EXCEPTION 'Invalid role: %', role_text;
  END IF;

  INSERT INTO public.profiles (id, role_id, username, phone, created_at)
  VALUES (
    NEW.id,
    role_id_val,
    NEW.raw_user_meta_data->>'username',
    NEW.raw_user_meta_data->>'phone',
    now()
  );

  RETURN NEW;
END;
$$;


ALTER FUNCTION "public"."handle_new_user"() OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."register_judge"("j_bio" "text", "j_speciality" "text", "j_institution" character varying, "j_last_education" "public"."judge_last_education_enum", "j_prefix" character varying, "j_suffix" character varying) RETURNS "void"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
  -- validasi user login
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  -- Validasi Data
  IF j_institution IS NULL OR TRIM(j_institution) = '' THEN
    RAISE EXCEPTION 'Institusi tidak boleh kosong';
  END IF;

  IF j_last_education IS NULL THEN
    RAISE EXCEPTION 'Pendidikan terakhir tidak boleh kosong';
  END IF;

  -- Insert ke tabel judges
  INSERT INTO public.judges (
    profile_id,
    bio,
    speciality,
    institution,
    last_education,
    prefix,
    suffix 
  )
  VALUES (
    auth.uid(),
    j_bio,
    j_speciality,
    j_institution,
    j_last_education,
    j_prefix,
    j_suffix 
  );
END;
$$;


ALTER FUNCTION "public"."register_judge"("j_bio" "text", "j_speciality" "text", "j_institution" character varying, "j_last_education" "public"."judge_last_education_enum", "j_prefix" character varying, "j_suffix" character varying) OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."register_organizer"("o_org_name" character varying, "o_org_desc" "text", "o_pic_name" character varying, "o_pic_phone" character varying, "o_addr" "text", "o_web" character varying) RETURNS "void"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
  -- validasi user login
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  -- Validasi Data
  IF o_org_name IS NULL OR TRIM(o_org_name) = '' THEN
    RAISE EXCEPTION 'Nama organisasi tidak boleh kosong';
  END IF;

  IF o_pic_name IS NULL OR TRIM(o_pic_name) = '' THEN
    RAISE EXCEPTION 'Nama PIC tidak boleh kosong';
  END IF;

  IF o_pic_phone IS NULL OR TRIM(o_pic_phone) = '' THEN
    RAISE EXCEPTION 'Nomor telepon PIC tidak boleh kosong';
  END IF;

  -- Insert ke tabel organizers
  INSERT INTO public.organizers (
    profile_id,
    organization_name,
    organization_description,
    pic_name,
    pic_phone,
    address,
    website 
  )
  VALUES (
    auth.uid(),
    o_org_name,
    o_org_desc,
    o_pic_name,
    o_pic_phone,
    o_addr,
    o_web 
  );
END;
$$;


ALTER FUNCTION "public"."register_organizer"("o_org_name" character varying, "o_org_desc" "text", "o_pic_name" character varying, "o_pic_phone" character varying, "o_addr" "text", "o_web" character varying) OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."register_participant"("p_city" character varying, "p_birth_date" "date", "p_edu_level" "public"."education_level_enum", "p_school" character varying, "p_prov" character varying, "p_reg" character varying, "p_dist" character varying, "p_addr" "text") RETURNS "void"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
DECLARE
  new_participant_id INT;
BEGIN
  -- validasi login
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  -- Validasi Data
  IF p_edu_level IS NULL THEN
    RAISE EXCEPTION 'Tingkat Pendidikan tidak boleh kosong';
  END IF;

  IF p_school IS NULL OR TRIM(p_school) = '' THEN
    RAISE EXCEPTION 'Nama Sekolah tidak boleh kosong';
  END IF;

  IF p_prov IS NULL OR TRIM(p_prov) = '' THEN
    RAISE EXCEPTION 'Provinsi tidak boleh kosong';
  END IF;

  IF p_reg IS NULL OR TRIM(p_reg) = '' THEN
    RAISE EXCEPTION 'Kota/Kabupaten tidak boleh kosong';
  END IF;

  IF p_dist IS NULL OR TRIM(p_dist) = '' THEN
    RAISE EXCEPTION 'Kecamatan tidak boleh kosong';
  END IF;

  IF p_addr IS NULL OR TRIM(p_addr) = '' THEN
    RAISE EXCEPTION 'Alamat Sekolah tidak boleh kosong';
  END IF;

  -- Insert participants
  INSERT INTO public.participants (profile_id, city, birth_date)
  VALUES (auth.uid(), p_city, p_birth_date)
  RETURNING participant_id INTO new_participant_id;

  -- Insert education
  INSERT INTO public.participant_education (
    participant_id,
    education_level,
    institution_name,
    province,
    regency,
    district,
    school_address
  )
  VALUES (
    new_participant_id,
    p_edu_level,
    p_school,
    p_prov,
    p_reg,
    p_dist,
    p_addr
  );
END;
$$;


ALTER FUNCTION "public"."register_participant"("p_city" character varying, "p_birth_date" "date", "p_edu_level" "public"."education_level_enum", "p_school" character varying, "p_prov" character varying, "p_reg" character varying, "p_dist" character varying, "p_addr" "text") OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."register_participant"("p_per_addr" character varying, "p_birth_date" "date", "p_country" "public"."country_enum", "p_edu_level" "public"."education_level_enum", "p_school" character varying, "p_prov" character varying, "p_reg" character varying, "p_dist" character varying, "p_addr" "text") RETURNS "void"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
DECLARE
  new_participant_id INT;
BEGIN
  -- validasi login
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  -- Validasi Data
    IF p_country IS NULL THEN
    RAISE EXCEPTION 'Negara Asal tidak boleh kosong';
  END IF;

  IF p_edu_level IS NULL THEN
    RAISE EXCEPTION 'Tingkat Pendidikan tidak boleh kosong';
  END IF;

  IF p_school IS NULL OR TRIM(p_school) = '' THEN
    RAISE EXCEPTION 'Nama Sekolah tidak boleh kosong';
  END IF;

  IF p_prov IS NULL OR TRIM(p_prov) = '' THEN
    RAISE EXCEPTION 'Provinsi tidak boleh kosong';
  END IF;

  IF p_reg IS NULL OR TRIM(p_reg) = '' THEN
    RAISE EXCEPTION 'Kota/Kabupaten tidak boleh kosong';
  END IF;

  IF p_dist IS NULL OR TRIM(p_dist) = '' THEN
    RAISE EXCEPTION 'Kecamatan tidak boleh kosong';
  END IF;

  -- Insert participants
  INSERT INTO public.participants (profile_id, address, birth_date, country)
  VALUES (auth.uid(), p_per_addr, p_birth_date, p_country)
  RETURNING participant_id INTO new_participant_id;

  -- Insert education
  INSERT INTO public.participant_education (
    participant_id,
    education_level,
    institution_name,
    province,
    regency,
    district,
    school_address
  )
  VALUES (
    new_participant_id,
    p_edu_level,
    p_school,
    p_prov,
    p_reg,
    p_dist,
    p_addr
  );
END;
$$;


ALTER FUNCTION "public"."register_participant"("p_per_addr" character varying, "p_birth_date" "date", "p_country" "public"."country_enum", "p_edu_level" "public"."education_level_enum", "p_school" character varying, "p_prov" character varying, "p_reg" character varying, "p_dist" character varying, "p_addr" "text") OWNER TO "postgres";

SET default_tablespace = '';

SET default_table_access_method = "heap";


CREATE TABLE IF NOT EXISTS "public"."award_categories" (
    "category_id" integer NOT NULL,
    "organizer_id" integer NOT NULL,
    "category_name" character varying(20) NOT NULL,
    "order" integer DEFAULT 1,
    "description" "text",
    "created_at" timestamp without time zone DEFAULT "now"(),
    "competition_id" integer NOT NULL
);


ALTER TABLE "public"."award_categories" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."award_categories_category_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."award_categories_category_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."award_categories_category_id_seq" OWNED BY "public"."award_categories"."category_id";



CREATE TABLE IF NOT EXISTS "public"."awards" (
    "award_id" integer NOT NULL,
    "category_id" integer,
    "entry_id" integer NOT NULL,
    "decided_by" integer NOT NULL,
    "notes" "text",
    "created_at" timestamp without time zone DEFAULT "now"(),
    "certificate_file_path" character varying(255),
    "certificate_external_url" character varying(255)
);


ALTER TABLE "public"."awards" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."awards_award_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."awards_award_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."awards_award_id_seq" OWNED BY "public"."awards"."award_id";



CREATE TABLE IF NOT EXISTS "public"."competitions" (
    "competition_id" integer NOT NULL,
    "event_id" integer NOT NULL,
    "competition_name" character varying(50) NOT NULL,
    "description" "text",
    "rule_text" "text",
    "guidebook_url" character varying(255),
    "type" "public"."competition_type_enum" DEFAULT 'individual'::"public"."competition_type_enum" NOT NULL,
    "max_teams" integer,
    "team_size_min" integer,
    "team_size_max" integer,
    "max_participants" integer,
    "price" numeric(12,2) DEFAULT 0,
    "status" "public"."competition_status_enum" DEFAULT 'draft'::"public"."competition_status_enum" NOT NULL,
    "created_at" timestamp without time zone DEFAULT "now"(),
    "updated_at" timestamp without time zone
);


ALTER TABLE "public"."competitions" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."competitions_competition_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."competitions_competition_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."competitions_competition_id_seq" OWNED BY "public"."competitions"."competition_id";



CREATE TABLE IF NOT EXISTS "public"."entries" (
    "entry_id" integer NOT NULL,
    "competition_id" integer NOT NULL,
    "leader_id" integer NOT NULL,
    "entry_type" "public"."entry_type_enum" NOT NULL,
    "entry_name" character varying(50) NOT NULL,
    "created_at" timestamp without time zone DEFAULT "now"()
);

ALTER TABLE ONLY "public"."entries" REPLICA IDENTITY FULL;


ALTER TABLE "public"."entries" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."entries_entry_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."entries_entry_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."entries_entry_id_seq" OWNED BY "public"."entries"."entry_id";



CREATE TABLE IF NOT EXISTS "public"."entry_members" (
    "member_id" integer NOT NULL,
    "entry_id" integer NOT NULL,
    "participant_id" integer NOT NULL,
    "role" "public"."entry_member_role_enum" DEFAULT 'member'::"public"."entry_member_role_enum",
    "joined_at" timestamp without time zone DEFAULT "now"(),
    "status" "public"."verification_status_enum" DEFAULT 'pending'::"public"."verification_status_enum"
);

ALTER TABLE ONLY "public"."entry_members" REPLICA IDENTITY FULL;


ALTER TABLE "public"."entry_members" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."entry_members_member_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."entry_members_member_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."entry_members_member_id_seq" OWNED BY "public"."entry_members"."member_id";



CREATE TABLE IF NOT EXISTS "public"."entry_payments" (
    "payment_id" integer NOT NULL,
    "competition_id" integer NOT NULL,
    "entry_id" integer,
    "amount" numeric(12,2) NOT NULL,
    "proof_image" character varying(255),
    "status" "public"."entry_payment_status_enum" DEFAULT 'pending'::"public"."entry_payment_status_enum",
    "verified_by" integer,
    "notes" "text",
    "created_at" timestamp without time zone DEFAULT "now"(),
    "verified_at" timestamp without time zone,
    "order_id" character varying(50) NOT NULL
);

ALTER TABLE ONLY "public"."entry_payments" REPLICA IDENTITY FULL;


ALTER TABLE "public"."entry_payments" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."entry_payments_payment_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."entry_payments_payment_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."entry_payments_payment_id_seq" OWNED BY "public"."entry_payments"."payment_id";



CREATE TABLE IF NOT EXISTS "public"."evaluation_criteria" (
    "criteria_id" integer NOT NULL,
    "stage_id" integer NOT NULL,
    "name" character varying(50) NOT NULL,
    "weight" numeric(5,2) NOT NULL,
    "min_score" numeric(5,2) DEFAULT 0,
    "max_score" numeric(5,2) DEFAULT 100,
    "description" "text",
    "created_at" timestamp without time zone DEFAULT "now"()
);


ALTER TABLE "public"."evaluation_criteria" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."evaluation_criteria_criteria_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."evaluation_criteria_criteria_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."evaluation_criteria_criteria_id_seq" OWNED BY "public"."evaluation_criteria"."criteria_id";



CREATE TABLE IF NOT EXISTS "public"."evaluations" (
    "evaluation_id" integer NOT NULL,
    "submission_id" integer NOT NULL,
    "judge_id" integer NOT NULL,
    "criteria_id" integer NOT NULL,
    "score" numeric(5,2) NOT NULL,
    "notes" "text",
    "created_at" timestamp without time zone DEFAULT "now"()
);


ALTER TABLE "public"."evaluations" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."evaluations_evaluation_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."evaluations_evaluation_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."evaluations_evaluation_id_seq" OWNED BY "public"."evaluations"."evaluation_id";



CREATE TABLE IF NOT EXISTS "public"."events" (
    "event_id" integer NOT NULL,
    "organizer_id" integer NOT NULL,
    "package_payment_id" integer NOT NULL,
    "event_name" character varying(50) NOT NULL,
    "year" integer NOT NULL,
    "description" "text",
    "poster" character varying(255),
    "start_date" "date" NOT NULL,
    "end_date" "date" NOT NULL,
    "location" "text",
    "status" "public"."event_status_enum" DEFAULT 'draft'::"public"."event_status_enum" NOT NULL,
    "allow_multi_comp" boolean DEFAULT false NOT NULL,
    "created_at" timestamp without time zone DEFAULT "now"(),
    "updated_at" timestamp without time zone,
    "event_guidebook" character varying,
    "published_at" timestamp without time zone,
    "is_published" boolean DEFAULT false NOT NULL
);


ALTER TABLE "public"."events" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."events_event_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."events_event_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."events_event_id_seq" OWNED BY "public"."events"."event_id";



CREATE TABLE IF NOT EXISTS "public"."judge_assignments" (
    "assignment_id" integer NOT NULL,
    "judge_id" integer NOT NULL,
    "stage_id" integer NOT NULL,
    "created_at" timestamp without time zone DEFAULT "now"(),
    "status" "public"."assignment_status_enum" DEFAULT 'active'::"public"."assignment_status_enum" NOT NULL
);


ALTER TABLE "public"."judge_assignments" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."judge_assignments_assignment_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."judge_assignments_assignment_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."judge_assignments_assignment_id_seq" OWNED BY "public"."judge_assignments"."assignment_id";



CREATE TABLE IF NOT EXISTS "public"."judge_invitations" (
    "invitation_id" integer NOT NULL,
    "competition_id" integer NOT NULL,
    "judge_id" integer NOT NULL,
    "status" "public"."invitation_status_enum" DEFAULT 'pending'::"public"."invitation_status_enum",
    "pesan_undangan" "text",
    "responded_at" timestamp without time zone,
    "created_at" timestamp without time zone DEFAULT "now"()
);

ALTER TABLE ONLY "public"."judge_invitations" REPLICA IDENTITY FULL;


ALTER TABLE "public"."judge_invitations" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."judge_invitations_invitation_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."judge_invitations_invitation_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."judge_invitations_invitation_id_seq" OWNED BY "public"."judge_invitations"."invitation_id";



CREATE OR REPLACE VIEW "public"."judge_submission_ranks" AS
 SELECT "e"."submission_id",
    "e"."judge_id",
    "ec"."stage_id",
    "sum"(("e"."score" * ("ec"."weight" / (100)::numeric))) AS "avg_judge",
    "rank"() OVER (PARTITION BY "e"."judge_id", "ec"."stage_id" ORDER BY ("sum"(("e"."score" * ("ec"."weight" / (100)::numeric)))) DESC) AS "judge_rank"
   FROM ("public"."evaluations" "e"
     JOIN "public"."evaluation_criteria" "ec" ON (("e"."criteria_id" = "ec"."criteria_id")))
  GROUP BY "e"."submission_id", "e"."judge_id", "ec"."stage_id";


ALTER VIEW "public"."judge_submission_ranks" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."judges" (
    "judge_id" integer NOT NULL,
    "profile_id" "uuid" NOT NULL,
    "bio" "text",
    "speciality" "text",
    "institution" character varying(150) NOT NULL,
    "created_at" timestamp without time zone DEFAULT "now"(),
    "last_education" "public"."judge_last_education_enum" NOT NULL,
    "prefix" character varying,
    "suffix" character varying
);


ALTER TABLE "public"."judges" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."judges_judge_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."judges_judge_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."judges_judge_id_seq" OWNED BY "public"."judges"."judge_id";



CREATE TABLE IF NOT EXISTS "public"."member_invitations" (
    "invitation_id" integer NOT NULL,
    "entry_id" integer NOT NULL,
    "participant_id" integer NOT NULL,
    "status" "public"."invitation_status_enum" DEFAULT 'pending'::"public"."invitation_status_enum",
    "created_at" timestamp without time zone DEFAULT "now"()
);

ALTER TABLE ONLY "public"."member_invitations" REPLICA IDENTITY FULL;


ALTER TABLE "public"."member_invitations" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."member_invitations_invitation_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."member_invitations_invitation_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."member_invitations_invitation_id_seq" OWNED BY "public"."member_invitations"."invitation_id";



CREATE TABLE IF NOT EXISTS "public"."organizers" (
    "organizer_id" integer NOT NULL,
    "profile_id" "uuid" NOT NULL,
    "organization_name" character varying(100) NOT NULL,
    "organization_description" "text",
    "pic_name" character varying(50) NOT NULL,
    "pic_phone" character varying(20) NOT NULL,
    "address" "text",
    "website" character varying(255),
    "logo" character varying(255),
    "status" "public"."organizer_status_enum" DEFAULT 'active'::"public"."organizer_status_enum" NOT NULL,
    "created_at" timestamp without time zone DEFAULT "now"(),
    "updated_at" timestamp without time zone
);


ALTER TABLE "public"."organizers" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."organizers_organizer_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."organizers_organizer_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."organizers_organizer_id_seq" OWNED BY "public"."organizers"."organizer_id";



CREATE TABLE IF NOT EXISTS "public"."package_payments" (
    "payment_id" integer NOT NULL,
    "organizer_id" integer NOT NULL,
    "package_id" integer NOT NULL,
    "amount" numeric(12,2) NOT NULL,
    "proof_image" character varying(255),
    "status" "public"."payment_status_enum" DEFAULT 'pending'::"public"."payment_status_enum",
    "notes" "text",
    "created_at" timestamp without time zone DEFAULT "now"(),
    "verified_at" timestamp without time zone,
    "order_id" character varying(50) NOT NULL,
    "is_used" boolean DEFAULT false NOT NULL,
    "used_at" timestamp without time zone
);

ALTER TABLE ONLY "public"."package_payments" REPLICA IDENTITY FULL;


ALTER TABLE "public"."package_payments" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."package_payments_payment_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."package_payments_payment_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."package_payments_payment_id_seq" OWNED BY "public"."package_payments"."payment_id";



CREATE TABLE IF NOT EXISTS "public"."packages" (
    "package_id" integer NOT NULL,
    "package_name" character varying(50) NOT NULL,
    "price" numeric(12,2) NOT NULL,
    "max_competitions" smallint NOT NULL,
    "max_stages" smallint NOT NULL,
    "upload_format" "public"."upload_format_enum" NOT NULL,
    "description" "text",
    "is_active" boolean DEFAULT true NOT NULL,
    "created_at" timestamp without time zone DEFAULT "now"(),
    "max_days" smallint NOT NULL
);


ALTER TABLE "public"."packages" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."packages_package_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."packages_package_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."packages_package_id_seq" OWNED BY "public"."packages"."package_id";



CREATE TABLE IF NOT EXISTS "public"."participant_education" (
    "id_education" integer NOT NULL,
    "participant_id" integer NOT NULL,
    "education_level" "public"."education_level_enum" NOT NULL,
    "institution_name" character varying(150) NOT NULL,
    "province" character varying(50) NOT NULL,
    "regency" character varying(50) NOT NULL,
    "district" character varying(50) NOT NULL,
    "school_address" "text",
    "supervisor_name" character varying(100),
    "supervisor_phone" character varying(20),
    "created_at" timestamp without time zone DEFAULT "now"(),
    "updated_at" timestamp without time zone,
    "student_id" character varying(50) NOT NULL,
    "student_id_photo" "text"
);


ALTER TABLE "public"."participant_education" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."participant_education_id_education_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."participant_education_id_education_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."participant_education_id_education_seq" OWNED BY "public"."participant_education"."id_education";



CREATE TABLE IF NOT EXISTS "public"."participants" (
    "participant_id" integer NOT NULL,
    "profile_id" "uuid" NOT NULL,
    "address" "text",
    "created_at" timestamp without time zone DEFAULT "now"(),
    "birth_date" "date" NOT NULL,
    "country" "public"."country_enum" DEFAULT 'indonesia'::"public"."country_enum" NOT NULL
);


ALTER TABLE "public"."participants" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."participants_participant_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."participants_participant_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."participants_participant_id_seq" OWNED BY "public"."participants"."participant_id";



CREATE TABLE IF NOT EXISTS "public"."profiles" (
    "id" "uuid" NOT NULL,
    "role_id" integer NOT NULL,
    "username" character varying(50) NOT NULL,
    "profile_image" character varying(255),
    "phone" character varying(20),
    "created_at" timestamp without time zone DEFAULT "now"(),
    "updated_at" timestamp without time zone
);


ALTER TABLE "public"."profiles" OWNER TO "postgres";


CREATE OR REPLACE VIEW "public"."public_profiles" AS
 SELECT "id",
    "role_id",
    "username",
    "profile_image"
   FROM "public"."profiles" "p";


ALTER VIEW "public"."public_profiles" OWNER TO "postgres";


CREATE OR REPLACE VIEW "public"."registered_participants" AS
 SELECT "em"."member_id",
    "em"."entry_id",
    "em"."participant_id",
    "em"."role",
    "em"."joined_at",
    "en"."competition_id",
    "c"."event_id",
    "e"."organizer_id"
   FROM ((("public"."entry_members" "em"
     JOIN "public"."entries" "en" ON (("em"."entry_id" = "en"."entry_id")))
     JOIN "public"."competitions" "c" ON (("en"."competition_id" = "c"."competition_id")))
     JOIN "public"."events" "e" ON (("c"."event_id" = "e"."event_id")));


ALTER VIEW "public"."registered_participants" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."roles" (
    "role_id" integer NOT NULL,
    "role_name" character varying(15) NOT NULL
);


ALTER TABLE "public"."roles" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."roles_role_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."roles_role_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."roles_role_id_seq" OWNED BY "public"."roles"."role_id";



CREATE TABLE IF NOT EXISTS "public"."sekolah" (
    "id" integer NOT NULL,
    "npsn" character varying(20) NOT NULL,
    "nama" character varying(150) NOT NULL,
    "bentuk_pendidikan" character varying(100) NOT NULL,
    "status_sekolah" character varying(50),
    "akreditasi" character varying(50),
    "provinsi" character varying(100),
    "kabupaten" character varying(100),
    "kecamatan" character varying(100),
    "alamat_jalan" "text",
    "bujur" double precision,
    "lintang" double precision,
    "kode_pos" character varying(20),
    "sekolah_id" "uuid",
    "path_file" "text",
    "kode_wilayah" character varying(20),
    "created_at" timestamp with time zone DEFAULT "timezone"('utc'::"text", "now"()) NOT NULL
);


ALTER TABLE "public"."sekolah" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."sekolah_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."sekolah_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."sekolah_id_seq" OWNED BY "public"."sekolah"."id";



CREATE TABLE IF NOT EXISTS "public"."stage_participants" (
    "stage_participant_id" integer NOT NULL,
    "stage_id" integer NOT NULL,
    "entry_id" integer NOT NULL,
    "final_score" numeric(5,2),
    "qualification_status" "public"."qualification_status_enum" DEFAULT 'pending'::"public"."qualification_status_enum",
    "decided_by" integer,
    "rank_position" integer,
    "judge_notes" "text",
    "entered_at" timestamp without time zone DEFAULT "now"()
);

ALTER TABLE ONLY "public"."stage_participants" REPLICA IDENTITY FULL;


ALTER TABLE "public"."stage_participants" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."stage_participants_stage_participant_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."stage_participants_stage_participant_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."stage_participants_stage_participant_id_seq" OWNED BY "public"."stage_participants"."stage_participant_id";



CREATE TABLE IF NOT EXISTS "public"."stage_timelines" (
    "timeline_id" integer NOT NULL,
    "stage_id" integer NOT NULL,
    "timeline_type" "public"."timeline_type_enum" NOT NULL,
    "timeline_order" integer NOT NULL,
    "start_date" "date" NOT NULL,
    "end_date" "date" NOT NULL,
    "location" character varying,
    "meeting_link" character varying
);


ALTER TABLE "public"."stage_timelines" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."stage_timelines_timeline_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."stage_timelines_timeline_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."stage_timelines_timeline_id_seq" OWNED BY "public"."stage_timelines"."timeline_id";



CREATE TABLE IF NOT EXISTS "public"."stages" (
    "stage_id" integer NOT NULL,
    "competition_id" integer NOT NULL,
    "stage_name" character varying(50) NOT NULL,
    "stage_order" integer NOT NULL,
    "max_qualified" integer,
    "start_date" "date",
    "end_date" "date",
    "status" "public"."stage_status_enum" DEFAULT 'not_started'::"public"."stage_status_enum",
    "created_at" timestamp without time zone DEFAULT "now"(),
    "stage_type" "public"."stage_type_enum" NOT NULL
);


ALTER TABLE "public"."stages" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."stages_stage_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."stages_stage_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."stages_stage_id_seq" OWNED BY "public"."stages"."stage_id";



CREATE TABLE IF NOT EXISTS "public"."submissions" (
    "submission_id" integer NOT NULL,
    "stage_id" integer NOT NULL,
    "entry_id" integer NOT NULL,
    "title" character varying(50) NOT NULL,
    "description" "text",
    "file_url" character varying(255),
    "uploaded_at" timestamp without time zone DEFAULT "now"(),
    "updated_at" timestamp without time zone,
    "link_url" character varying
);


ALTER TABLE "public"."submissions" OWNER TO "postgres";


CREATE SEQUENCE IF NOT EXISTS "public"."submissions_submission_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE "public"."submissions_submission_id_seq" OWNER TO "postgres";


ALTER SEQUENCE "public"."submissions_submission_id_seq" OWNED BY "public"."submissions"."submission_id";



ALTER TABLE ONLY "public"."award_categories" ALTER COLUMN "category_id" SET DEFAULT "nextval"('"public"."award_categories_category_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."awards" ALTER COLUMN "award_id" SET DEFAULT "nextval"('"public"."awards_award_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."competitions" ALTER COLUMN "competition_id" SET DEFAULT "nextval"('"public"."competitions_competition_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."entries" ALTER COLUMN "entry_id" SET DEFAULT "nextval"('"public"."entries_entry_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."entry_members" ALTER COLUMN "member_id" SET DEFAULT "nextval"('"public"."entry_members_member_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."entry_payments" ALTER COLUMN "payment_id" SET DEFAULT "nextval"('"public"."entry_payments_payment_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."evaluation_criteria" ALTER COLUMN "criteria_id" SET DEFAULT "nextval"('"public"."evaluation_criteria_criteria_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."evaluations" ALTER COLUMN "evaluation_id" SET DEFAULT "nextval"('"public"."evaluations_evaluation_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."events" ALTER COLUMN "event_id" SET DEFAULT "nextval"('"public"."events_event_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."judge_assignments" ALTER COLUMN "assignment_id" SET DEFAULT "nextval"('"public"."judge_assignments_assignment_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."judge_invitations" ALTER COLUMN "invitation_id" SET DEFAULT "nextval"('"public"."judge_invitations_invitation_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."judges" ALTER COLUMN "judge_id" SET DEFAULT "nextval"('"public"."judges_judge_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."member_invitations" ALTER COLUMN "invitation_id" SET DEFAULT "nextval"('"public"."member_invitations_invitation_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."organizers" ALTER COLUMN "organizer_id" SET DEFAULT "nextval"('"public"."organizers_organizer_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."package_payments" ALTER COLUMN "payment_id" SET DEFAULT "nextval"('"public"."package_payments_payment_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."packages" ALTER COLUMN "package_id" SET DEFAULT "nextval"('"public"."packages_package_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."participant_education" ALTER COLUMN "id_education" SET DEFAULT "nextval"('"public"."participant_education_id_education_seq"'::"regclass");



ALTER TABLE ONLY "public"."participants" ALTER COLUMN "participant_id" SET DEFAULT "nextval"('"public"."participants_participant_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."roles" ALTER COLUMN "role_id" SET DEFAULT "nextval"('"public"."roles_role_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."sekolah" ALTER COLUMN "id" SET DEFAULT "nextval"('"public"."sekolah_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."stage_participants" ALTER COLUMN "stage_participant_id" SET DEFAULT "nextval"('"public"."stage_participants_stage_participant_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."stage_timelines" ALTER COLUMN "timeline_id" SET DEFAULT "nextval"('"public"."stage_timelines_timeline_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."stages" ALTER COLUMN "stage_id" SET DEFAULT "nextval"('"public"."stages_stage_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."submissions" ALTER COLUMN "submission_id" SET DEFAULT "nextval"('"public"."submissions_submission_id_seq"'::"regclass");



ALTER TABLE ONLY "public"."award_categories"
    ADD CONSTRAINT "award_categories_pkey" PRIMARY KEY ("category_id");



ALTER TABLE ONLY "public"."awards"
    ADD CONSTRAINT "awards_pkey" PRIMARY KEY ("award_id");



ALTER TABLE ONLY "public"."competitions"
    ADD CONSTRAINT "competitions_pkey" PRIMARY KEY ("competition_id");



ALTER TABLE ONLY "public"."entries"
    ADD CONSTRAINT "entries_pkey" PRIMARY KEY ("entry_id");



ALTER TABLE ONLY "public"."entry_members"
    ADD CONSTRAINT "entry_members_pkey" PRIMARY KEY ("member_id");



ALTER TABLE ONLY "public"."entry_payments"
    ADD CONSTRAINT "entry_payments_order_id_key" UNIQUE ("order_id");



ALTER TABLE ONLY "public"."entry_payments"
    ADD CONSTRAINT "entry_payments_pkey" PRIMARY KEY ("payment_id");



ALTER TABLE ONLY "public"."evaluation_criteria"
    ADD CONSTRAINT "evaluation_criteria_pkey" PRIMARY KEY ("criteria_id");



ALTER TABLE ONLY "public"."evaluations"
    ADD CONSTRAINT "evaluations_pkey" PRIMARY KEY ("evaluation_id");



ALTER TABLE ONLY "public"."events"
    ADD CONSTRAINT "events_package_payment_id_key" UNIQUE ("package_payment_id");



ALTER TABLE ONLY "public"."events"
    ADD CONSTRAINT "events_pkey" PRIMARY KEY ("event_id");



ALTER TABLE ONLY "public"."judge_assignments"
    ADD CONSTRAINT "judge_assignments_pkey" PRIMARY KEY ("assignment_id");



ALTER TABLE ONLY "public"."judge_invitations"
    ADD CONSTRAINT "judge_invitations_pkey" PRIMARY KEY ("invitation_id");



ALTER TABLE ONLY "public"."judges"
    ADD CONSTRAINT "judges_pkey" PRIMARY KEY ("judge_id");



ALTER TABLE ONLY "public"."judges"
    ADD CONSTRAINT "judges_profile_id_key" UNIQUE ("profile_id");



ALTER TABLE ONLY "public"."member_invitations"
    ADD CONSTRAINT "member_invitations_pkey" PRIMARY KEY ("invitation_id");



ALTER TABLE ONLY "public"."organizers"
    ADD CONSTRAINT "organizers_pkey" PRIMARY KEY ("organizer_id");



ALTER TABLE ONLY "public"."organizers"
    ADD CONSTRAINT "organizers_profile_id_key" UNIQUE ("profile_id");



ALTER TABLE ONLY "public"."package_payments"
    ADD CONSTRAINT "package_payments_order_id_key" UNIQUE ("order_id");



ALTER TABLE ONLY "public"."package_payments"
    ADD CONSTRAINT "package_payments_pkey" PRIMARY KEY ("payment_id");



ALTER TABLE ONLY "public"."packages"
    ADD CONSTRAINT "packages_pkey" PRIMARY KEY ("package_id");



ALTER TABLE ONLY "public"."participant_education"
    ADD CONSTRAINT "participant_education_participant_id_key" UNIQUE ("participant_id");



ALTER TABLE ONLY "public"."participant_education"
    ADD CONSTRAINT "participant_education_pkey" PRIMARY KEY ("id_education");



ALTER TABLE ONLY "public"."participant_education"
    ADD CONSTRAINT "participant_education_student_id_key" UNIQUE ("student_id");



ALTER TABLE ONLY "public"."participants"
    ADD CONSTRAINT "participants_pkey" PRIMARY KEY ("participant_id");



ALTER TABLE ONLY "public"."participants"
    ADD CONSTRAINT "participants_profile_id_key" UNIQUE ("profile_id");



ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."roles"
    ADD CONSTRAINT "roles_pkey" PRIMARY KEY ("role_id");



ALTER TABLE ONLY "public"."sekolah"
    ADD CONSTRAINT "sekolah_npsn_key" UNIQUE ("npsn");



ALTER TABLE ONLY "public"."sekolah"
    ADD CONSTRAINT "sekolah_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."stage_participants"
    ADD CONSTRAINT "stage_participants_pkey" PRIMARY KEY ("stage_participant_id");



ALTER TABLE ONLY "public"."stage_timelines"
    ADD CONSTRAINT "stage_timelines_pkey" PRIMARY KEY ("timeline_id");



ALTER TABLE ONLY "public"."stages"
    ADD CONSTRAINT "stages_pkey" PRIMARY KEY ("stage_id");



ALTER TABLE ONLY "public"."submissions"
    ADD CONSTRAINT "submissions_pkey" PRIMARY KEY ("submission_id");



ALTER TABLE ONLY "public"."awards"
    ADD CONSTRAINT "uk_award_per_entry" UNIQUE ("category_id", "entry_id");



ALTER TABLE ONLY "public"."entry_members"
    ADD CONSTRAINT "uk_entry_participant" UNIQUE ("entry_id", "participant_id");



ALTER TABLE ONLY "public"."entries"
    ADD CONSTRAINT "uk_entry_per_competition" UNIQUE ("competition_id", "leader_id");



ALTER TABLE ONLY "public"."evaluations"
    ADD CONSTRAINT "uk_eval_per_submission_judge_criteria" UNIQUE ("submission_id", "judge_id", "criteria_id");



ALTER TABLE ONLY "public"."judge_invitations"
    ADD CONSTRAINT "uk_judge_per_competition" UNIQUE ("competition_id", "judge_id");



ALTER TABLE ONLY "public"."judge_assignments"
    ADD CONSTRAINT "uk_judge_per_stage" UNIQUE ("judge_id", "stage_id");



ALTER TABLE ONLY "public"."stage_participants"
    ADD CONSTRAINT "uk_stage_entry" UNIQUE ("stage_id", "entry_id");



CREATE INDEX "idx_sekolah_bentuk_pendidikan" ON "public"."sekolah" USING "btree" ("bentuk_pendidikan");



CREATE INDEX "idx_sekolah_kode_wilayah" ON "public"."sekolah" USING "btree" ("kode_wilayah");



CREATE INDEX "idx_sekolah_nama_trgm" ON "public"."sekolah" USING "gin" ("nama" "public"."gin_trgm_ops");



CREATE INDEX "idx_sekolah_npsn" ON "public"."sekolah" USING "btree" ("npsn");



ALTER TABLE ONLY "public"."award_categories"
    ADD CONSTRAINT "award_categories_competition_id_fkey" FOREIGN KEY ("competition_id") REFERENCES "public"."competitions"("competition_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."award_categories"
    ADD CONSTRAINT "award_categories_organizer_id_fkey" FOREIGN KEY ("organizer_id") REFERENCES "public"."organizers"("organizer_id");



ALTER TABLE ONLY "public"."awards"
    ADD CONSTRAINT "awards_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."award_categories"("category_id");



ALTER TABLE ONLY "public"."awards"
    ADD CONSTRAINT "awards_decided_by_fkey" FOREIGN KEY ("decided_by") REFERENCES "public"."organizers"("organizer_id");



ALTER TABLE ONLY "public"."awards"
    ADD CONSTRAINT "awards_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("entry_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."competitions"
    ADD CONSTRAINT "competitions_event_id_fkey" FOREIGN KEY ("event_id") REFERENCES "public"."events"("event_id");



ALTER TABLE ONLY "public"."entries"
    ADD CONSTRAINT "entries_competition_id_fkey" FOREIGN KEY ("competition_id") REFERENCES "public"."competitions"("competition_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."entries"
    ADD CONSTRAINT "entries_leader_id_fkey" FOREIGN KEY ("leader_id") REFERENCES "public"."participants"("participant_id");



ALTER TABLE ONLY "public"."entry_members"
    ADD CONSTRAINT "entry_members_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("entry_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."entry_members"
    ADD CONSTRAINT "entry_members_participant_id_fkey" FOREIGN KEY ("participant_id") REFERENCES "public"."participants"("participant_id");



ALTER TABLE ONLY "public"."entry_payments"
    ADD CONSTRAINT "entry_payments_competition_id_fkey" FOREIGN KEY ("competition_id") REFERENCES "public"."competitions"("competition_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."entry_payments"
    ADD CONSTRAINT "entry_payments_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("entry_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."entry_payments"
    ADD CONSTRAINT "entry_payments_verified_by_fkey" FOREIGN KEY ("verified_by") REFERENCES "public"."organizers"("organizer_id");



ALTER TABLE ONLY "public"."evaluation_criteria"
    ADD CONSTRAINT "evaluation_criteria_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "public"."stages"("stage_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."evaluations"
    ADD CONSTRAINT "evaluations_criteria_id_fkey" FOREIGN KEY ("criteria_id") REFERENCES "public"."evaluation_criteria"("criteria_id");



ALTER TABLE ONLY "public"."evaluations"
    ADD CONSTRAINT "evaluations_judge_id_fkey" FOREIGN KEY ("judge_id") REFERENCES "public"."judges"("judge_id");



ALTER TABLE ONLY "public"."evaluations"
    ADD CONSTRAINT "evaluations_submission_id_fkey" FOREIGN KEY ("submission_id") REFERENCES "public"."submissions"("submission_id");



ALTER TABLE ONLY "public"."events"
    ADD CONSTRAINT "events_organizer_id_fkey" FOREIGN KEY ("organizer_id") REFERENCES "public"."organizers"("organizer_id");



ALTER TABLE ONLY "public"."events"
    ADD CONSTRAINT "events_package_payment_id_fkey" FOREIGN KEY ("package_payment_id") REFERENCES "public"."package_payments"("payment_id");



ALTER TABLE ONLY "public"."judge_assignments"
    ADD CONSTRAINT "judge_assignments_judge_id_fkey" FOREIGN KEY ("judge_id") REFERENCES "public"."judges"("judge_id");



ALTER TABLE ONLY "public"."judge_assignments"
    ADD CONSTRAINT "judge_assignments_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "public"."stages"("stage_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."judge_invitations"
    ADD CONSTRAINT "judge_invitations_competition_id_fkey" FOREIGN KEY ("competition_id") REFERENCES "public"."competitions"("competition_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."judge_invitations"
    ADD CONSTRAINT "judge_invitations_judge_id_fkey" FOREIGN KEY ("judge_id") REFERENCES "public"."judges"("judge_id");



ALTER TABLE ONLY "public"."judges"
    ADD CONSTRAINT "judges_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "public"."profiles"("id");



ALTER TABLE ONLY "public"."member_invitations"
    ADD CONSTRAINT "member_invitations_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("entry_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."member_invitations"
    ADD CONSTRAINT "member_invitations_participant_id_fkey" FOREIGN KEY ("participant_id") REFERENCES "public"."participants"("participant_id");



ALTER TABLE ONLY "public"."organizers"
    ADD CONSTRAINT "organizers_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "public"."profiles"("id");



ALTER TABLE ONLY "public"."package_payments"
    ADD CONSTRAINT "package_payments_organizer_id_fkey" FOREIGN KEY ("organizer_id") REFERENCES "public"."organizers"("organizer_id");



ALTER TABLE ONLY "public"."package_payments"
    ADD CONSTRAINT "package_payments_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "public"."packages"("package_id");



ALTER TABLE ONLY "public"."participant_education"
    ADD CONSTRAINT "participant_education_participant_id_fkey" FOREIGN KEY ("participant_id") REFERENCES "public"."participants"("participant_id");



ALTER TABLE ONLY "public"."participants"
    ADD CONSTRAINT "participants_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "public"."profiles"("id");



ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_id_fkey" FOREIGN KEY ("id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "public"."roles"("role_id");



ALTER TABLE ONLY "public"."stage_participants"
    ADD CONSTRAINT "stage_participants_decided_by_fkey" FOREIGN KEY ("decided_by") REFERENCES "public"."organizers"("organizer_id");



ALTER TABLE ONLY "public"."stage_participants"
    ADD CONSTRAINT "stage_participants_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("entry_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."stage_participants"
    ADD CONSTRAINT "stage_participants_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "public"."stages"("stage_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."stage_timelines"
    ADD CONSTRAINT "stage_timelines_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "public"."stages"("stage_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."stages"
    ADD CONSTRAINT "stages_competition_id_fkey" FOREIGN KEY ("competition_id") REFERENCES "public"."competitions"("competition_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."submissions"
    ADD CONSTRAINT "submissions_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("entry_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."submissions"
    ADD CONSTRAINT "submissions_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "public"."stages"("stage_id") ON DELETE CASCADE;



CREATE POLICY "Allow admins to select all package payments" ON "public"."package_payments" FOR SELECT USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role_id" = 1)))));



CREATE POLICY "Allow admins to update all package payments" ON "public"."package_payments" FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "auth"."uid"()) AND ("profiles"."role_id" = 1)))));



CREATE POLICY "Allow authenticated users to delete entry_members" ON "public"."entry_members" FOR DELETE TO "authenticated" USING (true);



CREATE POLICY "Allow authenticated users to insert entry_members" ON "public"."entry_members" FOR INSERT TO "authenticated" WITH CHECK (true);



CREATE POLICY "Allow authenticated users to read entry_members" ON "public"."entry_members" FOR SELECT TO "authenticated" USING (true);



CREATE POLICY "Allow authenticated users to update" ON "public"."entry_members" FOR UPDATE TO "authenticated" USING (true) WITH CHECK (true);



CREATE POLICY "Allow insert for new user" ON "public"."profiles" FOR INSERT TO "authenticated" WITH CHECK (("auth"."uid"() = "id"));



CREATE POLICY "Allow organizer to insert own package payments" ON "public"."package_payments" FOR INSERT WITH CHECK (("organizer_id" IN ( SELECT "organizers"."organizer_id"
   FROM "public"."organizers"
  WHERE ("organizers"."profile_id" = "auth"."uid"()))));



CREATE POLICY "Allow organizer to select own package payments" ON "public"."package_payments" FOR SELECT USING (("organizer_id" IN ( SELECT "organizers"."organizer_id"
   FROM "public"."organizers"
  WHERE ("organizers"."profile_id" = "auth"."uid"()))));



CREATE POLICY "Allow organizers to update their package payments" ON "public"."package_payments" FOR UPDATE USING (("organizer_id" IN ( SELECT "organizers"."organizer_id"
   FROM "public"."organizers"
  WHERE ("organizers"."profile_id" = "auth"."uid"()))));



CREATE POLICY "Allow public read access to sekolah" ON "public"."sekolah" FOR SELECT USING (true);



CREATE POLICY "Insert own participant via profile" ON "public"."participants" FOR INSERT TO "authenticated" WITH CHECK (("profile_id" IN ( SELECT "profiles"."id"
   FROM "public"."profiles"
  WHERE (("profiles"."id" = "participants"."profile_id") AND ("profiles"."id" = "auth"."uid"())))));



CREATE POLICY "Read own profile" ON "public"."profiles" FOR SELECT TO "authenticated" USING (("auth"."uid"() = "id"));



CREATE POLICY "Update own profile" ON "public"."profiles" FOR UPDATE TO "authenticated" USING (("auth"."uid"() = "id"));



ALTER TABLE "public"."entry_members" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."package_payments" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."profiles" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."sekolah" ENABLE ROW LEVEL SECURITY;




ALTER PUBLICATION "supabase_realtime" OWNER TO "postgres";






ALTER PUBLICATION "supabase_realtime" ADD TABLE ONLY "public"."entries";



ALTER PUBLICATION "supabase_realtime" ADD TABLE ONLY "public"."entry_members";



ALTER PUBLICATION "supabase_realtime" ADD TABLE ONLY "public"."entry_payments";



ALTER PUBLICATION "supabase_realtime" ADD TABLE ONLY "public"."judge_invitations";



ALTER PUBLICATION "supabase_realtime" ADD TABLE ONLY "public"."member_invitations";



ALTER PUBLICATION "supabase_realtime" ADD TABLE ONLY "public"."package_payments";



ALTER PUBLICATION "supabase_realtime" ADD TABLE ONLY "public"."stage_participants";



GRANT USAGE ON SCHEMA "public" TO "postgres";
GRANT USAGE ON SCHEMA "public" TO "anon";
GRANT USAGE ON SCHEMA "public" TO "authenticated";
GRANT USAGE ON SCHEMA "public" TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_in"("cstring") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_in"("cstring") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_in"("cstring") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_in"("cstring") TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_out"("public"."gtrgm") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_out"("public"."gtrgm") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_out"("public"."gtrgm") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_out"("public"."gtrgm") TO "service_role";






















































































































































GRANT ALL ON FUNCTION "public"."gin_extract_query_trgm"("text", "internal", smallint, "internal", "internal", "internal", "internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gin_extract_query_trgm"("text", "internal", smallint, "internal", "internal", "internal", "internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gin_extract_query_trgm"("text", "internal", smallint, "internal", "internal", "internal", "internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gin_extract_query_trgm"("text", "internal", smallint, "internal", "internal", "internal", "internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gin_extract_value_trgm"("text", "internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gin_extract_value_trgm"("text", "internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gin_extract_value_trgm"("text", "internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gin_extract_value_trgm"("text", "internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gin_trgm_consistent"("internal", smallint, "text", integer, "internal", "internal", "internal", "internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gin_trgm_consistent"("internal", smallint, "text", integer, "internal", "internal", "internal", "internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gin_trgm_consistent"("internal", smallint, "text", integer, "internal", "internal", "internal", "internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gin_trgm_consistent"("internal", smallint, "text", integer, "internal", "internal", "internal", "internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gin_trgm_triconsistent"("internal", smallint, "text", integer, "internal", "internal", "internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gin_trgm_triconsistent"("internal", smallint, "text", integer, "internal", "internal", "internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gin_trgm_triconsistent"("internal", smallint, "text", integer, "internal", "internal", "internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gin_trgm_triconsistent"("internal", smallint, "text", integer, "internal", "internal", "internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_compress"("internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_compress"("internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_compress"("internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_compress"("internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_consistent"("internal", "text", smallint, "oid", "internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_consistent"("internal", "text", smallint, "oid", "internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_consistent"("internal", "text", smallint, "oid", "internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_consistent"("internal", "text", smallint, "oid", "internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_decompress"("internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_decompress"("internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_decompress"("internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_decompress"("internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_distance"("internal", "text", smallint, "oid", "internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_distance"("internal", "text", smallint, "oid", "internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_distance"("internal", "text", smallint, "oid", "internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_distance"("internal", "text", smallint, "oid", "internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_options"("internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_options"("internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_options"("internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_options"("internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_penalty"("internal", "internal", "internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_penalty"("internal", "internal", "internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_penalty"("internal", "internal", "internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_penalty"("internal", "internal", "internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_picksplit"("internal", "internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_picksplit"("internal", "internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_picksplit"("internal", "internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_picksplit"("internal", "internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_same"("public"."gtrgm", "public"."gtrgm", "internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_same"("public"."gtrgm", "public"."gtrgm", "internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_same"("public"."gtrgm", "public"."gtrgm", "internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_same"("public"."gtrgm", "public"."gtrgm", "internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."gtrgm_union"("internal", "internal") TO "postgres";
GRANT ALL ON FUNCTION "public"."gtrgm_union"("internal", "internal") TO "anon";
GRANT ALL ON FUNCTION "public"."gtrgm_union"("internal", "internal") TO "authenticated";
GRANT ALL ON FUNCTION "public"."gtrgm_union"("internal", "internal") TO "service_role";



GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "anon";
GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "service_role";



GRANT ALL ON FUNCTION "public"."register_judge"("j_bio" "text", "j_speciality" "text", "j_institution" character varying, "j_last_education" "public"."judge_last_education_enum", "j_prefix" character varying, "j_suffix" character varying) TO "anon";
GRANT ALL ON FUNCTION "public"."register_judge"("j_bio" "text", "j_speciality" "text", "j_institution" character varying, "j_last_education" "public"."judge_last_education_enum", "j_prefix" character varying, "j_suffix" character varying) TO "authenticated";
GRANT ALL ON FUNCTION "public"."register_judge"("j_bio" "text", "j_speciality" "text", "j_institution" character varying, "j_last_education" "public"."judge_last_education_enum", "j_prefix" character varying, "j_suffix" character varying) TO "service_role";



GRANT ALL ON FUNCTION "public"."register_organizer"("o_org_name" character varying, "o_org_desc" "text", "o_pic_name" character varying, "o_pic_phone" character varying, "o_addr" "text", "o_web" character varying) TO "anon";
GRANT ALL ON FUNCTION "public"."register_organizer"("o_org_name" character varying, "o_org_desc" "text", "o_pic_name" character varying, "o_pic_phone" character varying, "o_addr" "text", "o_web" character varying) TO "authenticated";
GRANT ALL ON FUNCTION "public"."register_organizer"("o_org_name" character varying, "o_org_desc" "text", "o_pic_name" character varying, "o_pic_phone" character varying, "o_addr" "text", "o_web" character varying) TO "service_role";



GRANT ALL ON FUNCTION "public"."register_participant"("p_city" character varying, "p_birth_date" "date", "p_edu_level" "public"."education_level_enum", "p_school" character varying, "p_prov" character varying, "p_reg" character varying, "p_dist" character varying, "p_addr" "text") TO "anon";
GRANT ALL ON FUNCTION "public"."register_participant"("p_city" character varying, "p_birth_date" "date", "p_edu_level" "public"."education_level_enum", "p_school" character varying, "p_prov" character varying, "p_reg" character varying, "p_dist" character varying, "p_addr" "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."register_participant"("p_city" character varying, "p_birth_date" "date", "p_edu_level" "public"."education_level_enum", "p_school" character varying, "p_prov" character varying, "p_reg" character varying, "p_dist" character varying, "p_addr" "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."register_participant"("p_per_addr" character varying, "p_birth_date" "date", "p_country" "public"."country_enum", "p_edu_level" "public"."education_level_enum", "p_school" character varying, "p_prov" character varying, "p_reg" character varying, "p_dist" character varying, "p_addr" "text") TO "anon";
GRANT ALL ON FUNCTION "public"."register_participant"("p_per_addr" character varying, "p_birth_date" "date", "p_country" "public"."country_enum", "p_edu_level" "public"."education_level_enum", "p_school" character varying, "p_prov" character varying, "p_reg" character varying, "p_dist" character varying, "p_addr" "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."register_participant"("p_per_addr" character varying, "p_birth_date" "date", "p_country" "public"."country_enum", "p_edu_level" "public"."education_level_enum", "p_school" character varying, "p_prov" character varying, "p_reg" character varying, "p_dist" character varying, "p_addr" "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."set_limit"(real) TO "postgres";
GRANT ALL ON FUNCTION "public"."set_limit"(real) TO "anon";
GRANT ALL ON FUNCTION "public"."set_limit"(real) TO "authenticated";
GRANT ALL ON FUNCTION "public"."set_limit"(real) TO "service_role";



GRANT ALL ON FUNCTION "public"."show_limit"() TO "postgres";
GRANT ALL ON FUNCTION "public"."show_limit"() TO "anon";
GRANT ALL ON FUNCTION "public"."show_limit"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."show_limit"() TO "service_role";



GRANT ALL ON FUNCTION "public"."show_trgm"("text") TO "postgres";
GRANT ALL ON FUNCTION "public"."show_trgm"("text") TO "anon";
GRANT ALL ON FUNCTION "public"."show_trgm"("text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."show_trgm"("text") TO "service_role";



GRANT ALL ON FUNCTION "public"."similarity"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."similarity"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."similarity"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."similarity"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."similarity_dist"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."similarity_dist"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."similarity_dist"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."similarity_dist"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."similarity_op"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."similarity_op"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."similarity_op"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."similarity_op"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."strict_word_similarity"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."strict_word_similarity"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."strict_word_similarity"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."strict_word_similarity"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."strict_word_similarity_commutator_op"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_commutator_op"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_commutator_op"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_commutator_op"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."strict_word_similarity_dist_commutator_op"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_dist_commutator_op"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_dist_commutator_op"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_dist_commutator_op"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."strict_word_similarity_dist_op"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_dist_op"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_dist_op"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_dist_op"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."strict_word_similarity_op"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_op"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_op"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."strict_word_similarity_op"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."word_similarity"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."word_similarity"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."word_similarity"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."word_similarity"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."word_similarity_commutator_op"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."word_similarity_commutator_op"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."word_similarity_commutator_op"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."word_similarity_commutator_op"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."word_similarity_dist_commutator_op"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."word_similarity_dist_commutator_op"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."word_similarity_dist_commutator_op"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."word_similarity_dist_commutator_op"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."word_similarity_dist_op"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."word_similarity_dist_op"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."word_similarity_dist_op"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."word_similarity_dist_op"("text", "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."word_similarity_op"("text", "text") TO "postgres";
GRANT ALL ON FUNCTION "public"."word_similarity_op"("text", "text") TO "anon";
GRANT ALL ON FUNCTION "public"."word_similarity_op"("text", "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."word_similarity_op"("text", "text") TO "service_role";


















GRANT ALL ON TABLE "public"."award_categories" TO "anon";
GRANT ALL ON TABLE "public"."award_categories" TO "authenticated";
GRANT ALL ON TABLE "public"."award_categories" TO "service_role";



GRANT ALL ON SEQUENCE "public"."award_categories_category_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."award_categories_category_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."award_categories_category_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."awards" TO "anon";
GRANT ALL ON TABLE "public"."awards" TO "authenticated";
GRANT ALL ON TABLE "public"."awards" TO "service_role";



GRANT ALL ON SEQUENCE "public"."awards_award_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."awards_award_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."awards_award_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."competitions" TO "anon";
GRANT ALL ON TABLE "public"."competitions" TO "authenticated";
GRANT ALL ON TABLE "public"."competitions" TO "service_role";



GRANT ALL ON SEQUENCE "public"."competitions_competition_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."competitions_competition_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."competitions_competition_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."entries" TO "anon";
GRANT ALL ON TABLE "public"."entries" TO "authenticated";
GRANT ALL ON TABLE "public"."entries" TO "service_role";



GRANT ALL ON SEQUENCE "public"."entries_entry_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."entries_entry_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."entries_entry_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."entry_members" TO "anon";
GRANT ALL ON TABLE "public"."entry_members" TO "authenticated";
GRANT ALL ON TABLE "public"."entry_members" TO "service_role";



GRANT ALL ON SEQUENCE "public"."entry_members_member_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."entry_members_member_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."entry_members_member_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."entry_payments" TO "anon";
GRANT ALL ON TABLE "public"."entry_payments" TO "authenticated";
GRANT ALL ON TABLE "public"."entry_payments" TO "service_role";



GRANT ALL ON SEQUENCE "public"."entry_payments_payment_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."entry_payments_payment_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."entry_payments_payment_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."evaluation_criteria" TO "anon";
GRANT ALL ON TABLE "public"."evaluation_criteria" TO "authenticated";
GRANT ALL ON TABLE "public"."evaluation_criteria" TO "service_role";



GRANT ALL ON SEQUENCE "public"."evaluation_criteria_criteria_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."evaluation_criteria_criteria_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."evaluation_criteria_criteria_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."evaluations" TO "anon";
GRANT ALL ON TABLE "public"."evaluations" TO "authenticated";
GRANT ALL ON TABLE "public"."evaluations" TO "service_role";



GRANT ALL ON SEQUENCE "public"."evaluations_evaluation_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."evaluations_evaluation_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."evaluations_evaluation_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."events" TO "anon";
GRANT ALL ON TABLE "public"."events" TO "authenticated";
GRANT ALL ON TABLE "public"."events" TO "service_role";



GRANT ALL ON SEQUENCE "public"."events_event_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."events_event_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."events_event_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."judge_assignments" TO "anon";
GRANT ALL ON TABLE "public"."judge_assignments" TO "authenticated";
GRANT ALL ON TABLE "public"."judge_assignments" TO "service_role";



GRANT ALL ON SEQUENCE "public"."judge_assignments_assignment_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."judge_assignments_assignment_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."judge_assignments_assignment_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."judge_invitations" TO "anon";
GRANT ALL ON TABLE "public"."judge_invitations" TO "authenticated";
GRANT ALL ON TABLE "public"."judge_invitations" TO "service_role";



GRANT ALL ON SEQUENCE "public"."judge_invitations_invitation_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."judge_invitations_invitation_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."judge_invitations_invitation_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."judge_submission_ranks" TO "anon";
GRANT ALL ON TABLE "public"."judge_submission_ranks" TO "authenticated";
GRANT ALL ON TABLE "public"."judge_submission_ranks" TO "service_role";



GRANT ALL ON TABLE "public"."judges" TO "anon";
GRANT ALL ON TABLE "public"."judges" TO "authenticated";
GRANT ALL ON TABLE "public"."judges" TO "service_role";



GRANT ALL ON SEQUENCE "public"."judges_judge_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."judges_judge_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."judges_judge_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."member_invitations" TO "anon";
GRANT ALL ON TABLE "public"."member_invitations" TO "authenticated";
GRANT ALL ON TABLE "public"."member_invitations" TO "service_role";



GRANT ALL ON SEQUENCE "public"."member_invitations_invitation_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."member_invitations_invitation_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."member_invitations_invitation_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."organizers" TO "anon";
GRANT ALL ON TABLE "public"."organizers" TO "authenticated";
GRANT ALL ON TABLE "public"."organizers" TO "service_role";



GRANT ALL ON SEQUENCE "public"."organizers_organizer_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."organizers_organizer_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."organizers_organizer_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."package_payments" TO "anon";
GRANT ALL ON TABLE "public"."package_payments" TO "authenticated";
GRANT ALL ON TABLE "public"."package_payments" TO "service_role";



GRANT ALL ON SEQUENCE "public"."package_payments_payment_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."package_payments_payment_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."package_payments_payment_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."packages" TO "anon";
GRANT ALL ON TABLE "public"."packages" TO "authenticated";
GRANT ALL ON TABLE "public"."packages" TO "service_role";



GRANT ALL ON SEQUENCE "public"."packages_package_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."packages_package_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."packages_package_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."participant_education" TO "anon";
GRANT ALL ON TABLE "public"."participant_education" TO "authenticated";
GRANT ALL ON TABLE "public"."participant_education" TO "service_role";



GRANT ALL ON SEQUENCE "public"."participant_education_id_education_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."participant_education_id_education_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."participant_education_id_education_seq" TO "service_role";



GRANT ALL ON TABLE "public"."participants" TO "anon";
GRANT ALL ON TABLE "public"."participants" TO "authenticated";
GRANT ALL ON TABLE "public"."participants" TO "service_role";



GRANT ALL ON SEQUENCE "public"."participants_participant_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."participants_participant_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."participants_participant_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."profiles" TO "anon";
GRANT ALL ON TABLE "public"."profiles" TO "authenticated";
GRANT ALL ON TABLE "public"."profiles" TO "service_role";



GRANT ALL ON TABLE "public"."public_profiles" TO "anon";
GRANT ALL ON TABLE "public"."public_profiles" TO "authenticated";
GRANT ALL ON TABLE "public"."public_profiles" TO "service_role";



GRANT ALL ON TABLE "public"."registered_participants" TO "anon";
GRANT ALL ON TABLE "public"."registered_participants" TO "authenticated";
GRANT ALL ON TABLE "public"."registered_participants" TO "service_role";



GRANT ALL ON TABLE "public"."roles" TO "anon";
GRANT ALL ON TABLE "public"."roles" TO "authenticated";
GRANT ALL ON TABLE "public"."roles" TO "service_role";



GRANT ALL ON SEQUENCE "public"."roles_role_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."roles_role_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."roles_role_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."sekolah" TO "anon";
GRANT ALL ON TABLE "public"."sekolah" TO "authenticated";
GRANT ALL ON TABLE "public"."sekolah" TO "service_role";



GRANT ALL ON SEQUENCE "public"."sekolah_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."sekolah_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."sekolah_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."stage_participants" TO "anon";
GRANT ALL ON TABLE "public"."stage_participants" TO "authenticated";
GRANT ALL ON TABLE "public"."stage_participants" TO "service_role";



GRANT ALL ON SEQUENCE "public"."stage_participants_stage_participant_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."stage_participants_stage_participant_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."stage_participants_stage_participant_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."stage_timelines" TO "anon";
GRANT ALL ON TABLE "public"."stage_timelines" TO "authenticated";
GRANT ALL ON TABLE "public"."stage_timelines" TO "service_role";



GRANT ALL ON SEQUENCE "public"."stage_timelines_timeline_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."stage_timelines_timeline_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."stage_timelines_timeline_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."stages" TO "anon";
GRANT ALL ON TABLE "public"."stages" TO "authenticated";
GRANT ALL ON TABLE "public"."stages" TO "service_role";



GRANT ALL ON SEQUENCE "public"."stages_stage_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."stages_stage_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."stages_stage_id_seq" TO "service_role";



GRANT ALL ON TABLE "public"."submissions" TO "anon";
GRANT ALL ON TABLE "public"."submissions" TO "authenticated";
GRANT ALL ON TABLE "public"."submissions" TO "service_role";



GRANT ALL ON SEQUENCE "public"."submissions_submission_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."submissions_submission_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."submissions_submission_id_seq" TO "service_role";









ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "service_role";






ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "service_role";






ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "service_role";































