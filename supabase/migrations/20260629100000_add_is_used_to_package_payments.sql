-- Add new columns to package_payments for usage tracking
ALTER TABLE public.package_payments ADD COLUMN IF NOT EXISTS is_used BOOLEAN DEFAULT false NOT NULL;
ALTER TABLE public.package_payments ADD COLUMN IF NOT EXISTS used_at TIMESTAMP;