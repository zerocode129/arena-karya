CREATE OR REPLACE FUNCTION public.register_participant(
  p_user_id UUID,
  p_city VARCHAR,
  p_birth_date DATE,
  p_edu_level public.education_level_enum,
  p_school VARCHAR,
  p_prov VARCHAR,
  p_reg VARCHAR,
  p_dist VARCHAR,
  p_addr TEXT
) RETURNS void AS $$
DECLARE
  new_participant_id INT;
BEGIN
  -- Validasi Data
  IF o_org_name IS NULL OR TRIM(o_org_name) = '' THEN
    RAISE EXCEPTION 'Nama organisasi tidak boleh kosong';
  END IF;
  
  -- Insert ke tabel participants
  INSERT INTO public.participants (profile_id, city, birth_date)
  VALUES (p_user_id, p_city, p_birth_date)
  RETURNING participant_id INTO new_participant_id;

  -- Insert ke tabel participant_education
  INSERT INTO public.participant_education (
    participant_id, education_level, institution_name, province, regency, district, school_address
  )
  VALUES (
    new_participant_id, p_edu_level, p_school, p_prov, p_reg, p_dist, p_addr
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;