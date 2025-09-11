import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import json
from datetime import datetime

class InternshipMatchingEngine:
    def __init__(self):
        self.students_data = []
        self.internships_data = []
        self.matches = []
        
    def load_sample_data(self):
        """Load sample student and internship data"""
        # Sample students data
        self.students_data = [
            {
                "id": "1",
                "name": "Priya Sharma",
                "skills": ["React", "JavaScript", "Node.js", "Python"],
                "location": "Rural Maharashtra",
                "education": "B.Tech Computer Science",
                "gpa": 8.5,
                "interests": ["Web Development", "AI/ML"],
                "category": "SC",
                "is_rural": True,
                "year_of_study": 3
            },
            {
                "id": "2", 
                "name": "Arjun Patel",
                "skills": ["Java", "Spring Boot", "MySQL", "AWS"],
                "location": "Ahmedabad, Gujarat",
                "education": "B.Tech Information Technology",
                "gpa": 9.1,
                "interests": ["Backend Development", "Cloud Computing"],
                "category": "General",
                "is_rural": False,
                "year_of_study": 4
            },
            {
                "id": "3",
                "name": "Sneha Reddy", 
                "skills": ["Data Analysis", "Python", "R", "Tableau"],
                "location": "Rural Telangana",
                "education": "B.Sc Statistics",
                "gpa": 8.8,
                "interests": ["Data Science", "Analytics"],
                "category": "OBC",
                "is_rural": True,
                "year_of_study": 3
            },
            {
                "id": "4",
                "name": "Rahul Kumar",
                "skills": ["Machine Learning", "Python", "TensorFlow", "Pandas"],
                "location": "Rural Bihar",
                "education": "B.Tech Electronics",
                "gpa": 8.2,
                "interests": ["AI/ML", "Data Science"],
                "category": "ST",
                "is_rural": True,
                "year_of_study": 4
            },
            {
                "id": "5",
                "name": "Ananya Singh",
                "skills": ["UI/UX Design", "Figma", "Adobe XD", "HTML/CSS"],
                "location": "Delhi",
                "education": "B.Des Product Design",
                "gpa": 9.0,
                "interests": ["Design", "User Experience"],
                "category": "General",
                "is_rural": False,
                "year_of_study": 3
            }
        ]
        
        # Sample internships data
        self.internships_data = [
            {
                "id": "1",
                "title": "Frontend Developer Intern",
                "company": "TechCorp India",
                "location": "Mumbai, Maharashtra", 
                "skills": ["React", "JavaScript", "CSS", "HTML"],
                "sector": "Technology",
                "duration": "6 months",
                "stipend": 25000,
                "capacity": 5,
                "min_gpa": 7.5,
                "preferred_year": [3, 4]
            },
            {
                "id": "2",
                "title": "Backend Developer Intern",
                "company": "StartupXYZ",
                "location": "Bangalore, Karnataka",
                "skills": ["Java", "Spring Boot", "MySQL", "REST APIs"],
                "sector": "Technology", 
                "duration": "4 months",
                "stipend": 30000,
                "capacity": 3,
                "min_gpa": 8.0,
                "preferred_year": [4]
            },
            {
                "id": "3",
                "title": "Data Analyst Intern",
                "company": "Analytics Pro",
                "location": "Hyderabad, Telangana",
                "skills": ["Python", "SQL", "Tableau", "Statistics"],
                "sector": "Analytics",
                "duration": "5 months", 
                "stipend": 22000,
                "capacity": 4,
                "min_gpa": 7.0,
                "preferred_year": [3, 4]
            },
            {
                "id": "4",
                "title": "ML Engineer Intern",
                "company": "AI Innovations",
                "location": "Pune, Maharashtra",
                "skills": ["Machine Learning", "Python", "TensorFlow", "Deep Learning"],
                "sector": "AI/ML",
                "duration": "6 months",
                "stipend": 35000,
                "capacity": 2,
                "min_gpa": 8.5,
                "preferred_year": [4]
            },
            {
                "id": "5",
                "title": "UX Designer Intern",
                "company": "Design Studio",
                "location": "Gurgaon, Haryana",
                "skills": ["UI/UX Design", "Figma", "User Research", "Prototyping"],
                "sector": "Design",
                "duration": "4 months",
                "stipend": 20000,
                "capacity": 3,
                "min_gpa": 7.5,
                "preferred_year": [3, 4]
            }
        ]
    
    def calculate_skill_similarity(self, student_skills, internship_skills):
        """Calculate skill similarity using TF-IDF and cosine similarity"""
        # Combine all skills into text format
        student_text = " ".join(student_skills).lower()
        internship_text = " ".join(internship_skills).lower()
        
        # Create TF-IDF vectors
        vectorizer = TfidfVectorizer()
        tfidf_matrix = vectorizer.fit_transform([student_text, internship_text])
        
        # Calculate cosine similarity
        similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
        return similarity * 100  # Convert to percentage
    
    def calculate_location_score(self, student_location, internship_location):
        """Calculate location preference score"""
        student_state = student_location.split(",")[-1].strip().lower()
        internship_state = internship_location.split(",")[-1].strip().lower()
        
        if student_state == internship_state:
            return 100  # Same state
        else:
            return 30   # Different state but still possible
    
    def calculate_interest_alignment(self, student_interests, internship_sector):
        """Calculate interest alignment score"""
        sector_lower = internship_sector.lower()
        for interest in student_interests:
            interest_lower = interest.lower()
            if (interest_lower in sector_lower or 
                sector_lower in interest_lower or
                any(keyword in interest_lower for keyword in ["web", "backend", "frontend"]) and "technology" in sector_lower):
                return 100
        return 20  # Minimal alignment
    
    def calculate_academic_score(self, student_gpa, min_gpa):
        """Calculate academic performance score"""
        if student_gpa >= min_gpa:
            # Normalize GPA score (assuming max GPA is 10)
            return min(100, (student_gpa / 10) * 100)
        else:
            return 0  # Below minimum requirement
    
    def calculate_diversity_bonus(self, student):
        """Calculate diversity and inclusion bonus"""
        bonus = 0
        if student["is_rural"]:
            bonus += 15  # Rural area bonus
        if student["category"] in ["SC", "ST", "OBC"]:
            bonus += 10  # Social category bonus
        return bonus
    
    def calculate_year_compatibility(self, student_year, preferred_years):
        """Calculate year of study compatibility"""
        if student_year in preferred_years:
            return 100
        elif abs(min(preferred_years) - student_year) <= 1:
            return 70  # Close to preferred year
        else:
            return 30  # Not ideal but possible
    
    def calculate_match_score(self, student, internship):
        """Calculate comprehensive match score using weighted algorithm"""
        
        # Weight distribution
        weights = {
            "skills": 0.35,      # 35% - Most important
            "location": 0.15,    # 15% - Geographic preference
            "interests": 0.15,   # 15% - Interest alignment
            "academic": 0.15,    # 15% - Academic performance
            "year": 0.10,        # 10% - Year compatibility
            "diversity": 0.10    # 10% - Diversity bonus
        }
        
        # Calculate individual scores
        skill_score = self.calculate_skill_similarity(student["skills"], internship["skills"])
        location_score = self.calculate_location_score(student["location"], internship["location"])
        interest_score = self.calculate_interest_alignment(student["interests"], internship["sector"])
        academic_score = self.calculate_academic_score(student["gpa"], internship["min_gpa"])
        year_score = self.calculate_year_compatibility(student["year_of_study"], internship["preferred_year"])
        diversity_bonus = self.calculate_diversity_bonus(student)
        
        # Calculate weighted final score
        final_score = (
            skill_score * weights["skills"] +
            location_score * weights["location"] +
            interest_score * weights["interests"] +
            academic_score * weights["academic"] +
            year_score * weights["year"] +
            diversity_bonus * weights["diversity"]
        )
        
        return min(100, final_score), {
            "skill_score": skill_score,
            "location_score": location_score,
            "interest_score": interest_score,
            "academic_score": academic_score,
            "year_score": year_score,
            "diversity_bonus": diversity_bonus
        }
    
    def generate_match_reasons(self, student, internship, score_breakdown):
        """Generate human-readable reasons for the match"""
        reasons = []
        
        # Skill matching reasons
        matching_skills = [skill for skill in student["skills"] 
                          if any(req_skill.lower() in skill.lower() or skill.lower() in req_skill.lower() 
                                for req_skill in internship["skills"])]
        if matching_skills:
            reasons.append(f"Strong skill match: {', '.join(matching_skills)}")
        
        # Location reasons
        if score_breakdown["location_score"] >= 100:
            reasons.append("Same state preference - no relocation needed")
        elif score_breakdown["location_score"] >= 30:
            reasons.append("Different state but manageable location")
        
        # Academic performance
        if score_breakdown["academic_score"] >= 90:
            reasons.append("Excellent academic performance")
        elif score_breakdown["academic_score"] >= 80:
            reasons.append("Strong academic background")
        
        # Interest alignment
        if score_breakdown["interest_score"] >= 100:
            reasons.append("Perfect interest-sector alignment")
        
        # Diversity factors
        if student["is_rural"]:
            reasons.append("Rural background - supports diversity goals")
        if student["category"] in ["SC", "ST", "OBC"]:
            reasons.append("Affirmative action eligibility")
        
        # Year compatibility
        if score_breakdown["year_score"] >= 100:
            reasons.append("Ideal year of study for this role")
        
        return reasons
    
    def run_matching_algorithm(self, min_score_threshold=60):
        """Run the complete matching algorithm"""
        print("🚀 Starting AI-powered internship matching...")
        print(f"📊 Processing {len(self.students_data)} students and {len(self.internships_data)} internships")
        
        matches = []
        
        for student in self.students_data:
            student_matches = []
            
            for internship in self.internships_data:
                # Calculate match score
                score, score_breakdown = self.calculate_match_score(student, internship)
                
                # Only include matches above threshold
                if score >= min_score_threshold:
                    reasons = self.generate_match_reasons(student, internship, score_breakdown)
                    
                    match = {
                        "student": student,
                        "internship": internship,
                        "score": round(score, 2),
                        "score_breakdown": score_breakdown,
                        "reasons": reasons,
                        "match_quality": self.get_match_quality(score)
                    }
                    
                    student_matches.append(match)
            
            # Sort matches by score for each student
            student_matches.sort(key=lambda x: x["score"], reverse=True)
            matches.extend(student_matches)
        
        # Sort all matches by score
        matches.sort(key=lambda x: x["score"], reverse=True)
        
        self.matches = matches
        
        print(f"✅ Matching complete! Found {len(matches)} high-quality matches")
        return matches
    
    def get_match_quality(self, score):
        """Determine match quality based on score"""
        if score >= 90:
            return "Excellent"
        elif score >= 80:
            return "Very Good"
        elif score >= 70:
            return "Good"
        elif score >= 60:
            return "Fair"
        else:
            return "Poor"
    
    def print_top_matches(self, top_n=10):
        """Print top N matches with detailed information"""
        print(f"\n🏆 TOP {min(top_n, len(self.matches))} MATCHES:")
        print("=" * 80)
        
        for i, match in enumerate(self.matches[:top_n]):
            student = match["student"]
            internship = match["internship"]
            
            print(f"\n#{i+1} | Score: {match['score']:.1f}% ({match['match_quality']})")
            print(f"👤 {student['name']} → 🏢 {internship['title']} at {internship['company']}")
            print(f"📍 {student['location']} → {internship['location']}")
            print(f"💰 Stipend: ₹{internship['stipend']:,}/month | Duration: {internship['duration']}")
            
            print("🎯 Match Reasons:")
            for reason in match["reasons"]:
                print(f"   • {reason}")
            
            print("📊 Score Breakdown:")
            breakdown = match["score_breakdown"]
            print(f"   • Skills: {breakdown['skill_score']:.1f}%")
            print(f"   • Location: {breakdown['location_score']:.1f}%")
            print(f"   • Interests: {breakdown['interest_score']:.1f}%")
            print(f"   • Academic: {breakdown['academic_score']:.1f}%")
            print(f"   • Year: {breakdown['year_score']:.1f}%")
            print(f"   • Diversity: {breakdown['diversity_bonus']:.1f}%")
            
            print("-" * 80)
    
    def export_matches_to_json(self, filename="matches_output.json"):
        """Export matches to JSON file"""
        with open(filename, 'w') as f:
            json.dump(self.matches, f, indent=2, default=str)
        print(f"📁 Matches exported to {filename}")
    
    def get_analytics(self):
        """Generate analytics about the matching results"""
        if not self.matches:
            return {}
        
        scores = [match["score"] for match in self.matches]
        
        analytics = {
            "total_matches": len(self.matches),
            "average_score": np.mean(scores),
            "median_score": np.median(scores),
            "max_score": np.max(scores),
            "min_score": np.min(scores),
            "excellent_matches": len([s for s in scores if s >= 90]),
            "good_matches": len([s for s in scores if 70 <= s < 90]),
            "fair_matches": len([s for s in scores if 60 <= s < 70])
        }
        
        return analytics

# Main execution
if __name__ == "__main__":
    # Initialize the matching engine
    engine = InternshipMatchingEngine()
    
    # Load sample data
    engine.load_sample_data()
    
    # Run the matching algorithm
    matches = engine.run_matching_algorithm(min_score_threshold=60)
    
    # Print top matches
    engine.print_top_matches(top_n=15)
    
    # Generate analytics
    analytics = engine.get_analytics()
    print(f"\n📈 MATCHING ANALYTICS:")
    print(f"Total Matches: {analytics['total_matches']}")
    print(f"Average Score: {analytics['average_score']:.1f}%")
    print(f"Excellent Matches (90%+): {analytics['excellent_matches']}")
    print(f"Good Matches (70-89%): {analytics['good_matches']}")
    print(f"Fair Matches (60-69%): {analytics['fair_matches']}")
    
    # Export results
    engine.export_matches_to_json("prashikay_matches.json")
    
    print("\n🎉 AI Matching Engine execution completed successfully!")
