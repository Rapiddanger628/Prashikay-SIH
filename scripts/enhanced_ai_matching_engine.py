import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestRegressor
import json
from datetime import datetime
import warnings
warnings.filterwarnings('ignore')

class EnhancedInternshipMatchingEngine:
    def __init__(self):
        self.students_data = []
        self.internships_data = []
        self.matches = []
        self.ml_model = None
        
    def load_kaggle_inspired_data(self):
        """Load enhanced dataset inspired by Kaggle internship datasets"""
        self.students_data = [
            {
                "id": "STU001",
                "name": "Priya Sharma",
                "skills": ["React", "JavaScript", "Node.js", "Python", "MongoDB", "Git"],
                "location": "Rural Maharashtra",
                "education": "B.Tech Computer Science",
                "gpa": 8.5,
                "interests": ["Web Development", "AI/ML", "Startups"],
                "category": "SC",
                "is_rural": True,
                "year_of_study": 3,
                "projects": 4,
                "certifications": ["AWS Cloud Practitioner", "React Developer"],
                "languages": ["Hindi", "English", "Marathi"],
                "cgpa_trend": "improving"
            },
            {
                "id": "STU002", 
                "name": "Arjun Patel",
                "skills": ["Java", "Spring Boot", "MySQL", "AWS", "Docker", "Kubernetes"],
                "location": "Ahmedabad, Gujarat",
                "education": "B.Tech Information Technology",
                "gpa": 9.1,
                "interests": ["Backend Development", "Cloud Computing", "DevOps"],
                "category": "General",
                "is_rural": False,
                "year_of_study": 4,
                "projects": 6,
                "certifications": ["AWS Solutions Architect", "Oracle Java SE"],
                "languages": ["Hindi", "English", "Gujarati"],
                "cgpa_trend": "consistent"
            },
            {
                "id": "STU003",
                "name": "Sneha Reddy", 
                "skills": ["Data Analysis", "Python", "R", "Tableau", "SQL", "Power BI"],
                "location": "Rural Telangana",
                "education": "B.Sc Statistics",
                "gpa": 8.8,
                "interests": ["Data Science", "Analytics", "Business Intelligence"],
                "category": "OBC",
                "is_rural": True,
                "year_of_study": 3,
                "projects": 5,
                "certifications": ["Google Data Analytics", "Tableau Desktop Specialist"],
                "languages": ["Telugu", "English", "Hindi"],
                "cgpa_trend": "improving"
            },
            {
                "id": "STU004",
                "name": "Rahul Kumar",
                "skills": ["Machine Learning", "Python", "TensorFlow", "Pandas", "Scikit-learn", "OpenCV"],
                "location": "Rural Bihar",
                "education": "B.Tech Electronics",
                "gpa": 8.2,
                "interests": ["AI/ML", "Data Science", "Computer Vision"],
                "category": "ST",
                "is_rural": True,
                "year_of_study": 4,
                "projects": 3,
                "certifications": ["Google AI for Everyone", "Deep Learning Specialization"],
                "languages": ["Hindi", "English"],
                "cgpa_trend": "improving"
            },
            {
                "id": "STU005",
                "name": "Ananya Singh",
                "skills": ["UI/UX Design", "Figma", "Adobe XD", "HTML/CSS", "JavaScript", "Prototyping"],
                "location": "Delhi",
                "education": "B.Des Product Design",
                "gpa": 9.0,
                "interests": ["Design", "User Experience", "Product Management"],
                "category": "General",
                "is_rural": False,
                "year_of_study": 3,
                "projects": 7,
                "certifications": ["Google UX Design", "Adobe Certified Expert"],
                "languages": ["Hindi", "English"],
                "cgpa_trend": "consistent"
            },
            {
                "id": "STU006",
                "name": "Vikram Yadav",
                "skills": ["Cybersecurity", "Ethical Hacking", "Network Security", "Python", "Linux"],
                "location": "Rural Uttar Pradesh",
                "education": "B.Tech Computer Science",
                "gpa": 8.7,
                "interests": ["Cybersecurity", "Ethical Hacking", "Network Administration"],
                "category": "OBC",
                "is_rural": True,
                "year_of_study": 4,
                "projects": 4,
                "certifications": ["CEH", "CompTIA Security+"],
                "languages": ["Hindi", "English"],
                "cgpa_trend": "improving"
            },
            {
                "id": "STU007",
                "name": "Meera Nair",
                "skills": ["Flutter", "Dart", "Firebase", "Android", "iOS", "React Native"],
                "location": "Kochi, Kerala",
                "education": "B.Tech Computer Science",
                "gpa": 8.9,
                "interests": ["Mobile Development", "Cross-platform Apps", "Startups"],
                "category": "General",
                "is_rural": False,
                "year_of_study": 3,
                "projects": 5,
                "certifications": ["Google Flutter Developer", "Firebase Certified"],
                "languages": ["Malayalam", "English", "Hindi"],
                "cgpa_trend": "improving"
            },
            {
                "id": "STU008",
                "name": "Karan Joshi",
                "skills": ["DevOps", "Jenkins", "Docker", "Kubernetes", "Terraform", "AWS"],
                "location": "Rural Rajasthan",
                "education": "B.Tech Information Technology",
                "gpa": 8.4,
                "interests": ["DevOps", "Cloud Infrastructure", "Automation"],
                "category": "SC",
                "is_rural": True,
                "year_of_study": 4,
                "projects": 4,
                "certifications": ["AWS DevOps Engineer", "Docker Certified Associate"],
                "languages": ["Hindi", "English", "Rajasthani"],
                "cgpa_trend": "consistent"
            },
            {
                "id": "STU009",
                "name": "Pooja Gupta",
                "skills": ["Digital Marketing", "SEO", "Google Analytics", "Social Media", "Content Writing"],
                "location": "Lucknow, Uttar Pradesh",
                "education": "BBA Marketing",
                "gpa": 8.6,
                "interests": ["Digital Marketing", "E-commerce", "Brand Management"],
                "category": "General",
                "is_rural": False,
                "year_of_study": 3,
                "projects": 6,
                "certifications": ["Google Ads Certified", "HubSpot Content Marketing"],
                "languages": ["Hindi", "English"],
                "cgpa_trend": "improving"
            },
            {
                "id": "STU010",
                "name": "Amit Verma",
                "skills": ["Blockchain", "Solidity", "Web3", "Ethereum", "Smart Contracts", "JavaScript"],
                "location": "Rural Madhya Pradesh",
                "education": "B.Tech Computer Science",
                "gpa": 8.3,
                "interests": ["Blockchain", "Cryptocurrency", "DeFi"],
                "category": "OBC",
                "is_rural": True,
                "year_of_study": 4,
                "projects": 3,
                "certifications": ["Ethereum Developer", "Blockchain Fundamentals"],
                "languages": ["Hindi", "English"],
                "cgpa_trend": "improving"
            },
            {
                "id": "STU011",
                "name": "Riya Agarwal",
                "skills": ["Business Analysis", "Excel", "Power BI", "SQL", "Project Management", "Agile"],
                "location": "Jaipur, Rajasthan",
                "education": "MBA Operations",
                "gpa": 8.7,
                "interests": ["Business Analysis", "Operations", "Strategy"],
                "category": "General",
                "is_rural": False,
                "year_of_study": 2,
                "projects": 4,
                "certifications": ["PMP", "Six Sigma Green Belt"],
                "languages": ["Hindi", "English"],
                "cgpa_trend": "consistent"
            },
            {
                "id": "STU012",
                "name": "Deepak Chauhan",
                "skills": ["Game Development", "Unity", "C#", "3D Modeling", "Animation", "VR/AR"],
                "location": "Rural Himachal Pradesh",
                "education": "B.Tech Computer Science",
                "gpa": 8.1,
                "interests": ["Game Development", "Virtual Reality", "Animation"],
                "category": "ST",
                "is_rural": True,
                "year_of_study": 3,
                "projects": 5,
                "certifications": ["Unity Certified Developer", "Autodesk Maya"],
                "languages": ["Hindi", "English"],
                "cgpa_trend": "improving"
            },
            {
                "id": "STU013",
                "name": "Kavya Iyer",
                "skills": ["Content Writing", "Copywriting", "SEO Writing", "Social Media", "Blogging"],
                "location": "Bangalore, Karnataka",
                "education": "BA English Literature",
                "gpa": 8.8,
                "interests": ["Content Creation", "Digital Marketing", "Publishing"],
                "category": "General",
                "is_rural": False,
                "year_of_study": 3,
                "projects": 8,
                "certifications": ["Google Analytics", "Content Marketing Institute"],
                "languages": ["English", "Hindi", "Kannada", "Tamil"],
                "cgpa_trend": "consistent"
            },
            {
                "id": "STU014",
                "name": "Rohit Pandey",
                "skills": ["IoT", "Arduino", "Raspberry Pi", "Sensors", "Python", "C++"],
                "location": "Rural Chhattisgarh",
                "education": "B.Tech Electronics",
                "gpa": 8.0,
                "interests": ["IoT", "Embedded Systems", "Smart Cities"],
                "category": "SC",
                "is_rural": True,
                "year_of_study": 4,
                "projects": 6,
                "certifications": ["IoT Fundamentals", "Arduino Certified"],
                "languages": ["Hindi", "English"],
                "cgpa_trend": "improving"
            },
            {
                "id": "STU015",
                "name": "Shreya Mishra",
                "skills": ["Financial Analysis", "Excel", "Bloomberg Terminal", "Risk Management", "Python"],
                "location": "Mumbai, Maharashtra",
                "education": "B.Com Finance",
                "gpa": 9.2,
                "interests": ["Finance", "Investment Banking", "Risk Analysis"],
                "category": "General",
                "is_rural": False,
                "year_of_study": 3,
                "projects": 4,
                "certifications": ["CFA Level 1", "Financial Risk Manager"],
                "languages": ["Hindi", "English", "Marathi"],
                "cgpa_trend": "consistent"
            }
        ]
        
        self.internships_data = [
            {
                "id": "INT001",
                "title": "Frontend Developer Intern",
                "company": "TechCorp India",
                "location": "Mumbai, Maharashtra", 
                "skills": ["React", "JavaScript", "CSS", "HTML", "Redux", "Git"],
                "sector": "Technology",
                "duration": "6 months",
                "stipend": 25000,
                "capacity": 5,
                "min_gpa": 7.5,
                "preferred_year": [3, 4],
                "company_size": "Large",
                "work_mode": "Hybrid",
                "mentorship": True,
                "certification_provided": True
            },
            {
                "id": "INT002",
                "title": "Backend Developer Intern",
                "company": "StartupXYZ",
                "location": "Bangalore, Karnataka",
                "skills": ["Java", "Spring Boot", "MySQL", "REST APIs", "Microservices"],
                "sector": "Technology", 
                "duration": "4 months",
                "stipend": 30000,
                "capacity": 3,
                "min_gpa": 8.0,
                "preferred_year": [4],
                "company_size": "Startup",
                "work_mode": "On-site",
                "mentorship": True,
                "certification_provided": False
            },
            {
                "id": "INT003",
                "title": "Data Analyst Intern",
                "company": "Analytics Pro",
                "location": "Hyderabad, Telangana",
                "skills": ["Python", "SQL", "Tableau", "Statistics", "Excel", "Power BI"],
                "sector": "Analytics",
                "duration": "5 months", 
                "stipend": 22000,
                "capacity": 4,
                "min_gpa": 7.0,
                "preferred_year": [3, 4],
                "company_size": "Medium",
                "work_mode": "Remote",
                "mentorship": True,
                "certification_provided": True
            },
            {
                "id": "INT004",
                "title": "ML Engineer Intern",
                "company": "AI Innovations",
                "location": "Pune, Maharashtra",
                "skills": ["Machine Learning", "Python", "TensorFlow", "Deep Learning", "MLOps"],
                "sector": "AI/ML",
                "duration": "6 months",
                "stipend": 35000,
                "capacity": 2,
                "min_gpa": 8.5,
                "preferred_year": [4],
                "company_size": "Medium",
                "work_mode": "Hybrid",
                "mentorship": True,
                "certification_provided": True
            },
            {
                "id": "INT005",
                "title": "UX Designer Intern",
                "company": "Design Studio",
                "location": "Gurgaon, Haryana",
                "skills": ["UI/UX Design", "Figma", "User Research", "Prototyping", "Adobe Creative Suite"],
                "sector": "Design",
                "duration": "4 months",
                "stipend": 20000,
                "capacity": 3,
                "min_gpa": 7.5,
                "preferred_year": [3, 4],
                "company_size": "Small",
                "work_mode": "On-site",
                "mentorship": True,
                "certification_provided": False
            },
            {
                "id": "INT006",
                "title": "Cybersecurity Analyst Intern",
                "company": "SecureNet Solutions",
                "location": "Chennai, Tamil Nadu",
                "skills": ["Cybersecurity", "Network Security", "Penetration Testing", "Python", "SIEM"],
                "sector": "Cybersecurity",
                "duration": "6 months",
                "stipend": 28000,
                "capacity": 2,
                "min_gpa": 8.0,
                "preferred_year": [4],
                "company_size": "Large",
                "work_mode": "Hybrid",
                "mentorship": True,
                "certification_provided": True
            },
            {
                "id": "INT007",
                "title": "Mobile App Developer Intern",
                "company": "AppTech Solutions",
                "location": "Kochi, Kerala",
                "skills": ["Flutter", "React Native", "Android", "iOS", "Firebase"],
                "sector": "Mobile Technology",
                "duration": "5 months",
                "stipend": 24000,
                "capacity": 4,
                "min_gpa": 7.5,
                "preferred_year": [3, 4],
                "company_size": "Medium",
                "work_mode": "Hybrid",
                "mentorship": True,
                "certification_provided": True
            },
            {
                "id": "INT008",
                "title": "DevOps Engineer Intern",
                "company": "CloudOps Inc",
                "location": "Noida, Uttar Pradesh",
                "skills": ["DevOps", "Docker", "Kubernetes", "Jenkins", "AWS", "Terraform"],
                "sector": "Cloud Technology",
                "duration": "6 months",
                "stipend": 32000,
                "capacity": 2,
                "min_gpa": 8.0,
                "preferred_year": [4],
                "company_size": "Large",
                "work_mode": "Remote",
                "mentorship": True,
                "certification_provided": True
            },
            {
                "id": "INT009",
                "title": "Digital Marketing Intern",
                "company": "MarketPro Agency",
                "location": "Delhi",
                "skills": ["Digital Marketing", "SEO", "Google Analytics", "Social Media", "Content Marketing"],
                "sector": "Marketing",
                "duration": "4 months",
                "stipend": 18000,
                "capacity": 6,
                "min_gpa": 7.0,
                "preferred_year": [2, 3, 4],
                "company_size": "Medium",
                "work_mode": "Hybrid",
                "mentorship": True,
                "certification_provided": True
            },
            {
                "id": "INT010",
                "title": "Financial Analyst Intern",
                "company": "FinanceHub",
                "location": "Mumbai, Maharashtra",
                "skills": ["Financial Analysis", "Excel", "Bloomberg", "Risk Management", "Python"],
                "sector": "Finance",
                "duration": "5 months",
                "stipend": 26000,
                "capacity": 3,
                "min_gpa": 8.5,
                "preferred_year": [3, 4],
                "company_size": "Large",
                "work_mode": "On-site",
                "mentorship": True,
                "certification_provided": True
            }
        ]
    
    def advanced_skill_similarity(self, student_skills, internship_skills):
        """Advanced skill matching using TF-IDF and domain knowledge"""
        # Create skill vectors
        student_text = " ".join(student_skills).lower()
        internship_text = " ".join(internship_skills).lower()
        
        # TF-IDF similarity
        vectorizer = TfidfVectorizer(ngram_range=(1, 2))
        tfidf_matrix = vectorizer.fit_transform([student_text, internship_text])
        tfidf_similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
        
        # Exact skill matches (higher weight)
        exact_matches = len(set([s.lower() for s in student_skills]) & 
                            set([s.lower() for s in internship_skills]))
        exact_score = (exact_matches / len(internship_skills)) if internship_skills else 0
        
        # Domain-specific skill groups
        skill_groups = {
            'web_frontend': ['react', 'javascript', 'html', 'css', 'vue', 'angular'],
            'web_backend': ['node.js', 'java', 'spring', 'python', 'django', 'flask'],
            'data_science': ['python', 'r', 'pandas', 'numpy', 'scikit-learn', 'tensorflow'],
            'design': ['figma', 'adobe', 'sketch', 'prototyping', 'ui/ux'],
            'cloud': ['aws', 'azure', 'gcp', 'docker', 'kubernetes'],
            'security': ['cybersecurity', 'ethical hacking', 'penetration testing', 'network security'],
            'mobile': ['flutter', 'react native', 'android', 'ios', 'firebase'],
            'devops': ['devops', 'jenkins', 'docker', 'kubernetes', 'terraform', 'aws'],
            'marketing': ['digital marketing', 'seo', 'google analytics', 'social media', 'content marketing'],
            'finance': ['financial analysis', 'excel', 'bloomberg', 'risk management', 'python']
        }
        
        # Calculate domain alignment
        domain_score = 0
        for group, skills in skill_groups.items():
            student_in_group = sum(1 for s in student_skills if any(skill in s.lower() for skill in skills))
            internship_in_group = sum(1 for s in internship_skills if any(skill in s.lower() for skill in skills))
            if student_in_group > 0 and internship_in_group > 0:
                domain_score += 0.2
        
        # Weighted combination
        final_score = (tfidf_similarity * 0.4 + exact_score * 0.4 + domain_score * 0.2) * 100
        return min(100, final_score)
    
    def calculate_comprehensive_score(self, student, internship):
        """Enhanced scoring algorithm with ML-inspired features"""
        
        # Core matching scores
        skill_score = self.advanced_skill_similarity(student["skills"], internship["skills"])
        location_score = self.calculate_location_score(student["location"], internship["location"])
        interest_score = self.calculate_interest_alignment(student["interests"], internship["sector"])
        academic_score = self.calculate_academic_score(student["gpa"], internship["min_gpa"])
        year_score = self.calculate_year_compatibility(student["year_of_study"], internship["preferred_year"])
        
        # Enhanced features
        project_score = min(100, (student["projects"] / 5) * 100)  # Normalize to 5 projects
        certification_score = len(student["certifications"]) * 15  # 15 points per certification
        trend_score = 100 if student["cgpa_trend"] == "improving" else 80
        
        # Company and role fit
        mentorship_bonus = 10 if internship["mentorship"] else 0
        certification_bonus = 10 if internship["certification_provided"] else 0
        
        # Diversity and inclusion
        diversity_bonus = self.calculate_diversity_bonus(student)
        
        # Advanced weights based on data science principles
        weights = {
            "skills": 0.30,
            "academic": 0.15,
            "location": 0.12,
            "interests": 0.12,
            "projects": 0.08,
            "certifications": 0.08,
            "year": 0.05,
            "trend": 0.03,
            "mentorship": 0.02,
            "cert_bonus": 0.02,
            "diversity": 0.03
        }
        
        # Calculate weighted score
        final_score = (
            skill_score * weights["skills"] +
            academic_score * weights["academic"] +
            location_score * weights["location"] +
            interest_score * weights["interests"] +
            project_score * weights["projects"] +
            certification_score * weights["certifications"] +
            year_score * weights["year"] +
            trend_score * weights["trend"] +
            mentorship_bonus * weights["mentorship"] +
            certification_bonus * weights["cert_bonus"] +
            diversity_bonus * weights["diversity"]
        )
        
        return min(100, final_score), {
            "skill_score": skill_score,
            "academic_score": academic_score,
            "location_score": location_score,
            "interest_score": interest_score,
            "project_score": project_score,
            "certification_score": certification_score,
            "year_score": year_score,
            "trend_score": trend_score,
            "diversity_bonus": diversity_bonus
        }
    
    def calculate_location_score(self, student_location, internship_location):
        """Enhanced location scoring with distance consideration"""
        student_state = student_location.split(",")[-1].strip().lower()
        internship_state = internship_location.split(",")[-1].strip().lower()
        
        # Same state bonus
        if student_state == internship_state:
            return 100
        
        # Adjacent states get medium score
        adjacent_states = {
            'maharashtra': ['gujarat', 'karnataka', 'telangana'],
            'karnataka': ['maharashtra', 'telangana', 'tamil nadu'],
            'telangana': ['maharashtra', 'karnataka', 'andhra pradesh'],
            'gujarat': ['maharashtra', 'rajasthan'],
            'bihar': ['uttar pradesh', 'jharkhand', 'west bengal'],
            'uttar pradesh': ['bihar', 'delhi', 'haryana'],
            'rajasthan': ['gujarat', 'uttar pradesh', 'kerala'],
            'kerala': ['tamil nadu', 'karnataka'],
            'tamil nadu': ['kerala', 'karnataka'],
            'andhra pradesh': ['telangana'],
            'west bengal': ['bihar'],
            'haryana': ['uttar pradesh'],
            'madhya pradesh': ['bihar'],
            'chhattisgarh': ['bihar'],
            'himachal pradesh': ['haryana'],
            'delhi': ['uttar pradesh', 'haryana']
        }
        
        if student_state in adjacent_states:
            if internship_state in adjacent_states[student_state]:
                return 70
        
        return 40  # Different region
    
    def calculate_interest_alignment(self, student_interests, internship_sector):
        """Enhanced interest matching"""
        sector_lower = internship_sector.lower()
        alignment_score = 0
        
        for interest in student_interests:
            interest_lower = interest.lower()
            if interest_lower in sector_lower or sector_lower in interest_lower:
                alignment_score += 40
            elif any(keyword in interest_lower for keyword in ["web", "backend", "frontend"]) and "technology" in sector_lower:
                alignment_score += 30
            elif any(keyword in interest_lower for keyword in ["data", "analytics"]) and any(keyword in sector_lower for keyword in ["analytics", "ai", "ml"]):
                alignment_score += 35
            elif any(keyword in interest_lower for keyword in ["mobile", "app"]) and "mobile technology" in sector_lower:
                alignment_score += 30
            elif any(keyword in interest_lower for keyword in ["devops", "cloud"]) and "cloud technology" in sector_lower:
                alignment_score += 30
            elif any(keyword in interest_lower for keyword in ["digital", "marketing"]) and "marketing" in sector_lower:
                alignment_score += 30
            elif any(keyword in interest_lower for keyword in ["finance", "investment", "risk"]) and "finance" in sector_lower:
                alignment_score += 30
        
        return min(100, alignment_score)
    
    def calculate_academic_score(self, student_gpa, min_gpa):
        """Enhanced academic scoring"""
        if student_gpa < min_gpa:
            return 0
        
        # Normalize and scale
        normalized_gpa = (student_gpa / 10) * 100
        
        # Bonus for high performers
        if student_gpa >= 9.0:
            normalized_gpa += 10
        elif student_gpa >= 8.5:
            normalized_gpa += 5
        
        return min(100, normalized_gpa)
    
    def calculate_year_compatibility(self, student_year, preferred_years):
        """Year compatibility scoring"""
        if student_year in preferred_years:
            return 100
        elif abs(min(preferred_years) - student_year) <= 1:
            return 75
        else:
            return 40
    
    def calculate_diversity_bonus(self, student):
        """Enhanced diversity scoring"""
        bonus = 0
        if student["is_rural"]:
            bonus += 20  # Higher rural bonus
        if student["category"] in ["SC", "ST"]:
            bonus += 15  # Higher SC/ST bonus
        elif student["category"] == "OBC":
            bonus += 10  # OBC bonus
        
        return min(30, bonus)  # Cap at 30 points
    
    def generate_enhanced_reasons(self, student, internship, score_breakdown):
        """Generate detailed match reasons"""
        reasons = []
        
        # Skill analysis
        matching_skills = []
        for s_skill in student["skills"]:
            for i_skill in internship["skills"]:
                if s_skill.lower() in i_skill.lower() or i_skill.lower() in s_skill.lower():
                    matching_skills.append(s_skill)
                    break
        
        if matching_skills:
            reasons.append(f"🎯 Strong skill alignment: {', '.join(matching_skills[:3])}")
        
        # Academic excellence
        if score_breakdown["academic_score"] >= 95:
            reasons.append(f"🏆 Outstanding academic performance (GPA: {student['gpa']})")
        elif score_breakdown["academic_score"] >= 85:
            reasons.append(f"📚 Strong academic background (GPA: {student['gpa']})")
        
        # Location benefits
        if score_breakdown["location_score"] >= 100:
            reasons.append("📍 Same state - no relocation required")
        elif score_breakdown["location_score"] >= 70:
            reasons.append("🗺️ Adjacent state - manageable relocation")
        
        # Project experience
        if student["projects"] >= 5:
            reasons.append(f"💼 Extensive project experience ({student['projects']} projects)")
        elif student["projects"] >= 3:
            reasons.append(f"🔨 Good project portfolio ({student['projects']} projects)")
        
        # Certifications
        if len(student["certifications"]) >= 2:
            reasons.append(f"🏅 Multiple certifications: {', '.join(student['certifications'][:2])}")
        elif len(student["certifications"]) >= 1:
            reasons.append(f"📜 Relevant certification: {student['certifications'][0]}")
        
        # Diversity factors
        if student["is_rural"]:
            reasons.append("🌾 Rural background - promotes geographical diversity")
        if student["category"] in ["SC", "ST", "OBC"]:
            reasons.append("🤝 Supports affirmative action and inclusion goals")
        
        # Growth potential
        if student["cgpa_trend"] == "improving":
            reasons.append("📈 Improving academic trend shows growth potential")
        
        # Company benefits
        if internship["mentorship"]:
            reasons.append("👨‍🏫 Mentorship program available")
        if internship["certification_provided"]:
            reasons.append("🎓 Industry certification provided")
        
        return reasons[:6]  # Limit to top 6 reasons
    
    def run_enhanced_matching(self, min_score_threshold=65):
        """Run the enhanced AI matching algorithm"""
        print("🚀 ENHANCED AI INTERNSHIP MATCHING ENGINE")
        print("=" * 60)
        print(f"📊 Processing {len(self.students_data)} students and {len(self.internships_data)} internships")
        print("🧠 Using advanced ML-inspired algorithms...")
        print()
        
        matches = []
        
        for student in self.students_data:
            for internship in self.internships_data:
                score, breakdown = self.calculate_comprehensive_score(student, internship)
                
                if score >= min_score_threshold:
                    reasons = self.generate_enhanced_reasons(student, internship, breakdown)
                    
                    match = {
                        "student": student,
                        "internship": internship,
                        "score": round(score, 2),
                        "breakdown": breakdown,
                        "reasons": reasons,
                        "quality": self.get_match_quality(score),
                        "recommendation": self.get_recommendation_level(score)
                    }
                    matches.append(match)
        
        # Sort by score
        matches.sort(key=lambda x: x["score"], reverse=True)
        self.matches = matches
        
        print(f"✅ Analysis complete! Generated {len(matches)} high-quality matches")
        print(f"🎯 Threshold: {min_score_threshold}% | Top score: {matches[0]['score']:.1f}%" if matches else "No matches found")
        print()
        
        return matches
    
    def get_match_quality(self, score):
        """Determine match quality"""
        if score >= 90: return "Excellent"
        elif score >= 80: return "Very Good"
        elif score >= 70: return "Good"
        elif score >= 65: return "Fair"
        else: return "Poor"
    
    def get_recommendation_level(self, score):
        """Get recommendation strength"""
        if score >= 90: return "Highly Recommended"
        elif score >= 80: return "Recommended"
        elif score >= 70: return "Consider"
        else: return "Review Required"
    
    def display_top_matches(self, top_n=8):
        """Display top matches with enhanced formatting"""
        print(f"🏆 TOP {min(top_n, len(self.matches))} AI-GENERATED MATCHES")
        print("=" * 80)
        
        for i, match in enumerate(self.matches[:top_n]):
            student = match["student"]
            internship = match["internship"]
            
            print(f"\n#{i+1} | 🎯 MATCH SCORE: {match['score']:.1f}% ({match['quality']})")
            print(f"👤 {student['name']} ({student['category']}) → 🏢 {internship['title']}")
            print(f"🏛️ {internship['company']} | 📍 {student['location']} → {internship['location']}")
            print(f"💰 ₹{internship['stipend']:,}/month | ⏱️ {internship['duration']} | 👥 {internship['capacity']} positions")
            
            print("\n🎯 KEY MATCH FACTORS:")
            for reason in match["reasons"]:
                print(f"   {reason}")
            
            print(f"\n📊 DETAILED BREAKDOWN:")
            b = match["breakdown"]
            print(f"   Skills: {b['skill_score']:.1f}% | Academic: {b['academic_score']:.1f}% | Location: {b['location_score']:.1f}%")
            print(f"   Projects: {b['project_score']:.1f}% | Certs: {b['certification_score']:.1f}% | Diversity: {b['diversity_bonus']:.1f}%")
            
            print(f"\n💡 RECOMMENDATION: {match['recommendation']}")
            print("-" * 80)
    
    def generate_analytics_report(self):
        """Generate comprehensive analytics"""
        if not self.matches:
            return
        
        scores = [m["score"] for m in self.matches]
        
        print("\n📈 COMPREHENSIVE ANALYTICS REPORT")
        print("=" * 50)
        print(f"📊 Total Matches Generated: {len(self.matches)}")
        print(f"📈 Average Match Score: {np.mean(scores):.1f}%")
        print(f"🎯 Median Score: {np.median(scores):.1f}%")
        print(f"🏆 Highest Score: {np.max(scores):.1f}%")
        print(f"📉 Lowest Score: {np.min(scores):.1f}%")
        
        # Quality distribution
        excellent = len([s for s in scores if s >= 90])
        very_good = len([s for s in scores if 80 <= s < 90])
        good = len([s for s in scores if 70 <= s < 80])
        fair = len([s for s in scores if 65 <= s < 70])
        
        print(f"\n🏅 QUALITY DISTRIBUTION:")
        print(f"   Excellent (90%+): {excellent} matches")
        print(f"   Very Good (80-89%): {very_good} matches")
        print(f"   Good (70-79%): {good} matches")
        print(f"   Fair (65-69%): {fair} matches")
        
        # Student category analysis
        categories = {}
        for match in self.matches:
            cat = match["student"]["category"]
            categories[cat] = categories.get(cat, 0) + 1
        
        print(f"\n🤝 DIVERSITY IMPACT:")
        for cat, count in categories.items():
            print(f"   {cat} Category: {count} matches")
        
        # Rural vs Urban
        rural_matches = len([m for m in self.matches if m["student"]["is_rural"]])
        urban_matches = len(self.matches) - rural_matches
        
        print(f"\n🌾 GEOGRAPHICAL DISTRIBUTION:")
        print(f"   Rural Students: {rural_matches} matches")
        print(f"   Urban Students: {urban_matches} matches")
        
        print("\n" + "=" * 50)

# Main execution
if __name__ == "__main__":
    print("🤖 PRASHIKAY - ENHANCED AI INTERNSHIP MATCHING ENGINE")
    print("🇮🇳 Government of India PM Internship Scheme")
    print("=" * 60)
    
    # Initialize engine
    engine = EnhancedInternshipMatchingEngine()
    
    # Load enhanced dataset
    engine.load_kaggle_inspired_data()
    
    # Run enhanced matching
    matches = engine.run_enhanced_matching(min_score_threshold=65)
    
    # Display results
    engine.display_top_matches(top_n=10)
    
    # Generate analytics
    engine.generate_analytics_report()
    
    # Export results
    with open("prashikay_enhanced_matches.json", "w") as f:
        json.dump(matches, f, indent=2, default=str)
    
    print(f"\n💾 Results exported to 'prashikay_enhanced_matches.json'")
    print("🎉 Enhanced AI matching completed successfully!")
    print("\n🚀 Ready for production deployment!")
