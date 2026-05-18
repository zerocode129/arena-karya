-- enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- insert profile sendiri
CREATE POLICY "insert own profile"
ON profiles
FOR INSERT
WITH CHECK (auth.uid() = id);

-- read profile sendiri
CREATE POLICY "read own profile"
ON profiles
FOR SELECT
USING (auth.uid() = id);