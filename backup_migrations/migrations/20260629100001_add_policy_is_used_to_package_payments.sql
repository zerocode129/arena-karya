CREATE POLICY "Allow organizers to update their package payments" 
ON public.package_payments
FOR UPDATE 
USING (
  organizer_id IN (
    SELECT organizer_id 
    FROM public.organizers 
    WHERE profile_id = auth.uid()
  )
);