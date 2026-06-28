CREATE OR REPLACE VIEW public_profiles AS
SELECT p.id, p.role_id, p.username, p.profile_image
FROM profiles p;