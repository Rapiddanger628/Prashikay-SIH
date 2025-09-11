-- Create profiles table for user management
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  user_type TEXT NOT NULL CHECK (user_type IN ('student', 'company', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create students table
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  education TEXT,
  gpa DECIMAL(3,2),
  skills TEXT[],
  interests TEXT[],
  location TEXT,
  category TEXT CHECK (category IN ('General', 'OBC', 'SC', 'ST', 'EWS')),
  is_rural BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create companies table
CREATE TABLE IF NOT EXISTS public.companies (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  industry TEXT,
  location TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create internships table
CREATE TABLE IF NOT EXISTS public.internships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  skills_required TEXT[],
  location TEXT,
  duration TEXT,
  stipend INTEGER,
  capacity INTEGER DEFAULT 1,
  sector TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create matches table for AI results
CREATE TABLE IF NOT EXISTS public.matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  internship_id UUID NOT NULL REFERENCES public.internships(id) ON DELETE CASCADE,
  score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
  reasons TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(student_id, internship_id)
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.internships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- RLS Policies for students
CREATE POLICY "students_select_own" ON public.students FOR SELECT USING (auth.uid() = id);
CREATE POLICY "students_insert_own" ON public.students FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "students_update_own" ON public.students FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "students_delete_own" ON public.students FOR DELETE USING (auth.uid() = id);

-- RLS Policies for companies
CREATE POLICY "companies_select_own" ON public.companies FOR SELECT USING (auth.uid() = id);
CREATE POLICY "companies_insert_own" ON public.companies FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "companies_update_own" ON public.companies FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "companies_delete_own" ON public.companies FOR DELETE USING (auth.uid() = id);

-- RLS Policies for internships (companies can manage their own, students can view all active)
CREATE POLICY "internships_select_all_active" ON public.internships FOR SELECT USING (is_active = true);
CREATE POLICY "internships_company_manage" ON public.internships FOR ALL USING (
  company_id IN (SELECT id FROM public.companies WHERE id = auth.uid())
);

-- RLS Policies for matches (students can view their own matches, companies can view matches for their internships)
CREATE POLICY "matches_select_student" ON public.matches FOR SELECT USING (
  student_id = auth.uid()
);
CREATE POLICY "matches_select_company" ON public.matches FOR SELECT USING (
  internship_id IN (SELECT id FROM public.internships WHERE company_id = auth.uid())
);
CREATE POLICY "matches_insert_system" ON public.matches FOR INSERT WITH CHECK (true);
