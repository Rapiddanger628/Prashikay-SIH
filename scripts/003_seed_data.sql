-- Insert sample internships (these will be available for matching)
INSERT INTO public.internships (id, company_id, title, description, skills_required, location, duration, stipend, capacity, sector, is_active) VALUES
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'ML Engineer Intern', 'Work on machine learning projects', ARRAY['Machine Learning', 'Python', 'TensorFlow'], 'Pune, Maharashtra', '6 months', 35000, 2, 'AI/ML', true),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'Data Analyst Intern', 'Analyze data and create insights', ARRAY['Python', 'SQL', 'Tableau', 'Statistics'], 'Hyderabad, Telangana', '5 months', 22000, 4, 'Analytics', true),
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440000', 'Mobile App Developer', 'Build cross-platform mobile apps', ARRAY['Flutter', 'Dart', 'Firebase', 'React Native'], 'Kochi, Kerala', '4 months', 28000, 3, 'Mobile Development', true),
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000', 'Web Developer Intern', 'Full-stack web development', ARRAY['React', 'Node.js', 'JavaScript', 'MongoDB'], 'Bangalore, Karnataka', '6 months', 30000, 5, 'Web Development', true),
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440000', 'DevOps Engineer Intern', 'Cloud infrastructure and deployment', ARRAY['AWS', 'Docker', 'Kubernetes', 'Linux'], 'Mumbai, Maharashtra', '5 months', 32000, 2, 'DevOps', true);

-- Note: We'll create a dummy company entry for these internships
INSERT INTO public.companies (id, company_name, email, industry, location) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Tech Innovations Pvt Ltd', 'hr@techinnovations.com', 'Technology', 'Multiple Locations')
ON CONFLICT (id) DO NOTHING;
