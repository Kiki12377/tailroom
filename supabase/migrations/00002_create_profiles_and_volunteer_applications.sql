
-- 1. Create user role enum
CREATE TYPE public.user_role AS ENUM ('user', 'admin');

-- 2. Create profiles table (synced from auth.users)
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  phone text,
  username text UNIQUE,
  display_name text,
  avatar_url text,
  bio text,
  role public.user_role NOT NULL DEFAULT 'user',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Trigger to auto-create profile on new auth user
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, phone, role)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.phone,
    'user'::public.user_role
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 4. Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 5. Helper function to get user role (avoids infinite recursion)
CREATE OR REPLACE FUNCTION public.get_user_role(uid uuid)
RETURNS public.user_role
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = uid;
$$;

-- 6. Profiles policies
CREATE POLICY "Admins have full access to profiles" ON public.profiles
  FOR ALL TO authenticated USING (public.get_user_role(auth.uid()) = 'admin'::public.user_role);

CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id)
  WITH CHECK (role IS NOT DISTINCT FROM public.get_user_role(auth.uid()));

-- 7. Public view for read-only access
CREATE VIEW public.public_profiles AS
  SELECT id, username, display_name, avatar_url, bio, role FROM public.profiles;

-- 8. volunteer_applications table
CREATE TABLE public.volunteer_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  applicant_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  rescue_id uuid NOT NULL,
  name text NOT NULL,
  phone text NOT NULL,
  availability text,
  experience text,
  motivation text,
  status text NOT NULL DEFAULT 'pending',
  reviewer_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewed_at timestamptz,
  review_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT status_check CHECK (status IN ('pending', 'approved', 'rejected'))
);

-- 9. Enable RLS on volunteer_applications
ALTER TABLE public.volunteer_applications ENABLE ROW LEVEL SECURITY;

-- 10. Helper function for volunteer applications
CREATE OR REPLACE FUNCTION public.can_view_volunteer_application(app_applicant_id uuid)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT (
    app_applicant_id = auth.uid()
    OR public.get_user_role(auth.uid()) = 'admin'::public.user_role
  );
$$;

-- 11. Volunteer application policies
CREATE POLICY "Users can submit volunteer applications" ON public.volunteer_applications
  FOR INSERT TO authenticated WITH CHECK (applicant_id = auth.uid());

CREATE POLICY "Users can view their own applications or admins view all" ON public.volunteer_applications
  FOR SELECT TO authenticated USING (public.can_view_volunteer_application(applicant_id));

CREATE POLICY "Admins can update applications" ON public.volunteer_applications
  FOR UPDATE TO authenticated USING (public.get_user_role(auth.uid()) = 'admin'::public.user_role);

-- 12. Anon users can view volunteer application counts (no personal data)
CREATE POLICY "Public can view application count" ON public.volunteer_applications
  FOR SELECT TO anon USING (false);

-- 13. Enable realtime for volunteer_applications
ALTER PUBLICATION supabase_realtime ADD TABLE public.volunteer_applications;
