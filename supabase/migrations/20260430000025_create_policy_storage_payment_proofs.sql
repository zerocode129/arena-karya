-- Policy: User hanya bisa MENGUNGGAH (INSERT) ke foldernya sendiri
CREATE POLICY "Allow users to upload to their own folder"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'payment_proofs' 
  AND auth.uid()::text = (storage.foldername(name))[2]
);

-- Policy: User hanya bisa MELIHAT (SELECT) file di foldernya sendiri
CREATE POLICY "Allow users to view their own folder"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'payment_proofs' 
  AND auth.uid()::text = (storage.foldername(name))[2]
);

-- Policy (Opsional): User hanya bisa MENGHAPUS/UPDATE file di foldernya sendiri
CREATE POLICY "Allow users to update/delete their own folder"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'payment_proofs' 
  AND auth.uid()::text = (storage.foldername(name))[2]
);