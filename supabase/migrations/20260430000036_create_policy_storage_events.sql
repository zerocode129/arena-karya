CREATE POLICY "Full Access On Buckets Events For Authenticated User"
ON storage.objects FOR ALL
TO authenticated
USING (bucket_id = 'events')
WITH CHECK (bucket_id = 'events');