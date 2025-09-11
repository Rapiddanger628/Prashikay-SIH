-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, user_type)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', 'New User'),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'user_type', 'student')
  )
  ON CONFLICT (id) DO NOTHING;

  -- If user is a student, create student profile
  IF COALESCE(NEW.raw_user_meta_data ->> 'user_type', 'student') = 'student' THEN
    INSERT INTO public.students (id, full_name, email)
    VALUES (
      NEW.id,
      COALESCE(NEW.raw_user_meta_data ->> 'full_name', 'New Student'),
      NEW.email
    )
    ON CONFLICT (id) DO NOTHING;
  END IF;

  -- If user is a company, create company profile
  IF COALESCE(NEW.raw_user_meta_data ->> 'user_type', 'student') = 'company' THEN
    INSERT INTO public.companies (id, company_name, email)
    VALUES (
      NEW.id,
      COALESCE(NEW.raw_user_meta_data ->> 'company_name', 'New Company'),
      NEW.email
    )
    ON CONFLICT (id) DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$;

-- Create trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
