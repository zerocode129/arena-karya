-- Add Verification Status to entry_members
ALTER TABLE public.entry_members
ADD COLUMN status verification_status_enum DEFAULT 'pending';