-- Policy SELECT (View File): Penyelenggara (Organizer) bisa melihat file submission untuk event yang mereka buat
CREATE POLICY "Organizers can view submissions for their events"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'submissions' 
  AND auth.uid() IN (
    SELECT o.profile_id
    FROM organizers o
    JOIN events e ON e.organizer_id = o.organizer_id
    WHERE e.event_id = NULLIF(regexp_replace(split_part(name, '/', 1), '\D', '', 'g'), '')::integer
  )
);
