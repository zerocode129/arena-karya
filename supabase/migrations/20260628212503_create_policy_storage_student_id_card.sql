-- Allow Organizer to view if participant is in their event
CREATE POLICY "Allow organizers to view Student ID Cards"
ON storage.objects FOR SELECT
USING (
    bucket_id = 'student_id_cards' AND
    EXISTS (
        SELECT 1 FROM public.events e
        JOIN public.competitions c ON e.event_id = c.event_id
        JOIN public.entries en ON c.competition_id = en.competition_id
        JOIN public.entry_members em ON en.entry_id = em.entry_id
        JOIN public.participants p ON em.participant_id = p.participant_id
        JOIN public.organizers o ON e.organizer_id = o.organizer_id
        WHERE p.profile_id::text = (storage.foldername(name))[1] 
          AND o.profile_id = auth.uid()
    )
);

-- Allow participants to view their own
CREATE POLICY "Allow participant to view their own Student ID Card"
ON storage.objects FOR SELECT
USING (
    bucket_id = 'student_id_cards' AND
    (storage.foldername(name))[1] = auth.uid()::text
);

-- Allow authenticated participants to upload their own
CREATE POLICY "Allow participant to upload their own Student ID Card" ON storage.objects FOR INSERT TO authenticated 
WITH CHECK (
  bucket_id = 'student_id_cards' AND
  (storage.foldername(name))[1] = auth.uid()::text AND
  EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = auth.uid() AND p.role_id = 4
  )
);

-- Allow authenticated participants to update their own
CREATE POLICY "Allow participant to update their own Student ID Card" ON storage.objects FOR UPDATE TO authenticated 
USING (
  bucket_id = 'student_id_cards' AND
  (storage.foldername(name))[1] = auth.uid()::text AND
  EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = auth.uid() AND p.role_id = 4
  )
);

-- Allow authenticated participants to delete their own
CREATE POLICY "Allow participant to delete their own Student ID Card"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'student_id_cards' AND
    (storage.foldername(name))[1] = auth.uid()::text AND
    EXISTS (
        SELECT 1 FROM public.profiles p
        WHERE p.id = auth.uid() AND p.role_id = 4
    )
);