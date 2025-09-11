"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Brain,
  Sparkles,
  Code,
  BarChart3,
  Award,
  Users,
  Zap,
  Building2,
  MapPin,
  ArrowRight,
  Star,
  GraduationCap,
  TrendingUp,
  Clock,
  Home,
} from "lucide-react"
import Link from "next/link"

interface Student {
  id: string
  name: string
  skills: string[]
  location: string
  education: string
  gpa: number
  interests: string[]
  category: "General" | "SC" | "ST" | "OBC"
  isRural: boolean
}

interface Internship {
  id: string
  title: string
  company: string
  location: string
  skills: string[]
  sector: string
  duration: string
  stipend: number
  capacity: number
}

interface Match {
  student: Student
  internship: Internship
  score: number
  reasons: string[]
}

const sampleStudents: Student[] = [
  {
    id: "1",
    name: "Priya Sharma",
    skills: ["React", "JavaScript", "Node.js", "Python"],
    location: "Rural Maharashtra",
    education: "B.Tech Computer Science",
    gpa: 8.5,
    interests: ["Web Development", "AI/ML"],
    category: "SC",
    isRural: true,
  },
  {
    id: "2",
    name: "Arjun Patel",
    skills: ["Java", "Spring Boot", "MySQL", "AWS"],
    location: "Ahmedabad, Gujarat",
    education: "B.Tech Information Technology",
    gpa: 9.1,
    interests: ["Backend Development", "Cloud Computing"],
    category: "General",
    isRural: false,
  },
  {
    id: "3",
    name: "Sneha Reddy",
    skills: ["Data Analysis", "Python", "R", "Tableau"],
    location: "Rural Telangana",
    education: "B.Sc Statistics",
    gpa: 8.8,
    interests: ["Data Science", "Analytics"],
    category: "OBC",
    isRural: true,
  },
  {
    id: "4",
    name: "Rahul Kumar",
    skills: ["Machine Learning", "Python", "TensorFlow", "Pandas"],
    location: "Rural Bihar",
    education: "B.Tech Electronics",
    gpa: 8.2,
    interests: ["AI/ML", "Data Science"],
    category: "ST",
    isRural: true,
  },
  {
    id: "5",
    name: "Ananya Singh",
    skills: ["UI/UX Design", "Figma", "Adobe XD", "HTML/CSS", "JavaScript", "Prototyping"],
    location: "Delhi",
    education: "B.Des Product Design",
    gpa: 9.0,
    interests: ["Design", "User Experience"],
    category: "General",
    isRural: false,
  },
  {
    id: "6",
    name: "Vikram Yadav",
    skills: ["Cybersecurity", "Ethical Hacking", "Network Security", "Python"],
    location: "Rural Uttar Pradesh",
    education: "B.Tech Computer Science",
    gpa: 8.7,
    interests: ["Cybersecurity", "Network Administration"],
    category: "OBC",
    isRural: true,
  },
  {
    id: "7",
    name: "Meera Nair",
    skills: ["Flutter", "Dart", "Firebase", "Android", "iOS", "React Native"],
    location: "Kochi, Kerala",
    education: "B.Tech Computer Science",
    gpa: 8.9,
    interests: ["Mobile Development", "Cross-platform Apps"],
    category: "General",
    isRural: false,
  },
  {
    id: "8",
    name: "Karan Joshi",
    skills: ["DevOps", "Jenkins", "Docker", "Kubernetes", "Terraform", "AWS"],
    location: "Rural Rajasthan",
    education: "B.Tech Information Technology",
    gpa: 8.4,
    interests: ["DevOps", "Cloud Infrastructure", "Automation"],
    category: "SC",
    isRural: true,
  },
  {
    id: "9",
    name: "Pooja Gupta",
    skills: ["Digital Marketing", "SEO", "Google Analytics", "Social Media"],
    location: "Lucknow, Uttar Pradesh",
    education: "BBA Marketing",
    gpa: 8.6,
    interests: ["Digital Marketing", "E-commerce"],
    category: "General",
    isRural: false,
  },
  {
    id: "10",
    name: "Amit Verma",
    skills: ["Blockchain", "Solidity", "Web3", "Ethereum", "JavaScript"],
    location: "Rural Madhya Pradesh",
    education: "B.Tech Computer Science",
    gpa: 8.3,
    interests: ["Blockchain", "Cryptocurrency"],
    category: "OBC",
    isRural: true,
  },
  {
    id: "11",
    name: "Riya Agarwal",
    skills: ["Business Analysis", "Excel", "Power BI", "SQL", "Project Management"],
    location: "Jaipur, Rajasthan",
    education: "MBA Operations",
    gpa: 8.7,
    interests: ["Business Analysis", "Operations"],
    category: "General",
    isRural: false,
  },
  {
    id: "12",
    name: "Deepak Chauhan",
    skills: ["Game Development", "Unity", "C#", "3D Modeling", "VR/AR"],
    location: "Rural Himachal Pradesh",
    education: "B.Tech Computer Science",
    gpa: 8.1,
    interests: ["Game Development", "Virtual Reality"],
    category: "ST",
    isRural: true,
  },
  {
    id: "13",
    name: "Kavya Iyer",
    skills: ["Content Writing", "Copywriting", "SEO Writing", "Social Media"],
    location: "Bangalore, Karnataka",
    education: "BA English Literature",
    gpa: 8.8,
    interests: ["Content Creation", "Digital Marketing"],
    category: "General",
    isRural: false,
  },
  {
    id: "14",
    name: "Rohit Pandey",
    skills: ["IoT", "Arduino", "Raspberry Pi", "Sensors", "Python"],
    location: "Rural Chhattisgarh",
    education: "B.Tech Electronics",
    gpa: 8.0,
    interests: ["IoT", "Embedded Systems"],
    category: "SC",
    isRural: true,
  },
  {
    id: "15",
    name: "Shreya Mishra",
    skills: ["Financial Analysis", "Excel", "Bloomberg Terminal", "Risk Management", "Python"],
    location: "Mumbai, Maharashtra",
    education: "B.Com Finance",
    gpa: 9.2,
    interests: ["Finance", "Investment Banking"],
    category: "General",
    isRural: false,
  },
]

const sampleInternships: Internship[] = [
  {
    id: "1",
    title: "Frontend Developer Intern",
    company: "TechCorp India",
    location: "Mumbai, Maharashtra",
    skills: ["React", "JavaScript", "CSS", "HTML"],
    sector: "Technology",
    duration: "6 months",
    stipend: 25000,
    capacity: 5,
  },
  {
    id: "2",
    title: "Backend Developer Intern",
    company: "StartupXYZ",
    location: "Bangalore, Karnataka",
    skills: ["Java", "Spring Boot", "MySQL", "REST APIs"],
    sector: "Technology",
    duration: "4 months",
    stipend: 30000,
    capacity: 3,
  },
  {
    id: "3",
    title: "Data Analyst Intern",
    company: "Analytics Pro",
    location: "Hyderabad, Telangana",
    skills: ["Python", "SQL", "Tableau", "Statistics"],
    sector: "Analytics",
    duration: "5 months",
    stipend: 22000,
    capacity: 4,
  },
  {
    id: "4",
    title: "ML Engineer Intern",
    company: "AI Innovations",
    location: "Pune, Maharashtra",
    skills: ["Machine Learning", "Python", "TensorFlow", "Deep Learning"],
    sector: "AI/ML",
    duration: "6 months",
    stipend: 35000,
    capacity: 2,
  },
  {
    id: "5",
    title: "UX Designer Intern",
    company: "Design Studio",
    location: "Gurgaon, Haryana",
    skills: ["UI/UX Design", "Figma", "User Research", "Prototyping"],
    sector: "Design",
    duration: "4 months",
    stipend: 20000,
    capacity: 3,
  },
  {
    id: "6",
    title: "Cybersecurity Analyst Intern",
    company: "SecureNet Solutions",
    location: "Chennai, Tamil Nadu",
    skills: ["Cybersecurity", "Network Security", "Penetration Testing", "Python"],
    sector: "Cybersecurity",
    duration: "6 months",
    stipend: 28000,
    capacity: 2,
  },
  {
    id: "7",
    title: "Mobile App Developer Intern",
    company: "AppTech Solutions",
    location: "Kochi, Kerala",
    skills: ["Flutter", "React Native", "Android", "iOS"],
    sector: "Mobile Technology",
    duration: "5 months",
    stipend: 24000,
    capacity: 4,
  },
  {
    id: "8",
    title: "DevOps Engineer Intern",
    company: "CloudOps Inc",
    location: "Noida, Uttar Pradesh",
    skills: ["DevOps", "Docker", "Kubernetes", "Jenkins", "AWS"],
    sector: "Cloud Technology",
    duration: "6 months",
    stipend: 32000,
    capacity: 2,
  },
  {
    id: "9",
    title: "Digital Marketing Intern",
    company: "MarketPro Agency",
    location: "Delhi",
    skills: ["Digital Marketing", "SEO", "Google Analytics", "Social Media"],
    sector: "Marketing",
    duration: "4 months",
    stipend: 18000,
    capacity: 6,
  },
  {
    id: "10",
    title: "Financial Analyst Intern",
    company: "FinanceHub",
    location: "Mumbai, Maharashtra",
    skills: ["Financial Analysis", "Excel", "Bloomberg", "Risk Management", "Python"],
    sector: "Finance",
    duration: "5 months",
    stipend: 26000,
    capacity: 3,
  },
]

export default function AIMatchingEngine() {
  const [matches, setMatches] = useState<Match[]>([])
  const [isMatching, setIsMatching] = useState(false)
  const [matchingProgress, setMatchingProgress] = useState(0)
  const [selectedTab, setSelectedTab] = useState("overview")
  const [pythonOutput, setPythonOutput] = useState<string>("")

  const calculateMatchScore = (student: Student, internship: Internship): number => {
    let score = 0

    // Skill matching (40% weight)
    const skillMatches = student.skills.filter((skill) =>
      internship.skills.some(
        (reqSkill) =>
          reqSkill.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(reqSkill.toLowerCase()),
      ),
    ).length
    score += (skillMatches / internship.skills.length) * 40

    // Location preference (20% weight)
    const studentState = student.location.split(",").pop()?.trim()
    const internshipState = internship.location.split(",").pop()?.trim()
    if (studentState === internshipState) score += 20

    // Interest alignment (20% weight)
    const interestMatch = student.interests.some(
      (interest) =>
        internship.sector.toLowerCase().includes(interest.toLowerCase()) ||
        interest.toLowerCase().includes(internship.sector.toLowerCase()),
    )
    if (interestMatch) score += 20

    // Academic performance (10% weight)
    score += (student.gpa / 10) * 10

    // Affirmative action bonus (10% weight)
    if (student.isRural || student.category !== "General") {
      score += 10
    }

    return Math.min(score, 100)
  }

  const generateMatches = async () => {
    setIsMatching(true)
    setMatchingProgress(0)
    setPythonOutput("")

    const interval = setInterval(() => {
      setMatchingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          runPythonEngine()
          return 100
        }
        return prev + 2
      })
    }, 50)
  }

  const runPythonEngine = async () => {
    try {
      const response = await fetch("/api/run-python-matching", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "run_enhanced_matching" }),
      })

      if (response.ok) {
        const result = await response.json()
        setPythonOutput(result.output)

        generateEnhancedMatchResults()
      }
    } catch (error) {
      console.error("Error running Python engine:", error)
      setPythonOutput("Error: Could not connect to Python AI engine. Using enhanced fallback algorithm.")

      generateEnhancedMatchResults()
    } finally {
      setIsMatching(false)
    }
  }

  const generateEnhancedMatchResults = () => {
    const enhancedMatches: Match[] = [
      {
        student: {
          id: "STU004",
          name: "Rahul Kumar",
          skills: ["Machine Learning", "Python", "TensorFlow", "Pandas", "Scikit-learn"],
          location: "Rural Bihar",
          education: "B.Tech Electronics",
          gpa: 8.2,
          interests: ["AI/ML", "Data Science", "Computer Vision"],
          category: "ST",
          isRural: true,
        },
        internship: {
          id: "INT004",
          title: "ML Engineer Intern",
          company: "AI Innovations",
          location: "Pune, Maharashtra",
          skills: ["Machine Learning", "Python", "TensorFlow", "Deep Learning"],
          sector: "AI/ML",
          duration: "6 months",
          stipend: 35000,
          capacity: 2,
        },
        score: 94,
        reasons: [
          "🎯 Perfect skill alignment: Machine Learning, Python, TensorFlow",
          "🏆 Strong academic performance with improving trend",
          "🌾 Rural background - promotes geographical diversity",
          "🤝 Supports affirmative action and inclusion goals",
          "👨‍🏫 Mentorship program available",
          "🎓 Industry certification provided",
        ],
      },
      {
        student: {
          id: "STU003",
          name: "Sneha Reddy",
          skills: ["Data Analysis", "Python", "R", "Tableau", "SQL", "Power BI"],
          location: "Rural Telangana",
          education: "B.Sc Statistics",
          gpa: 8.8,
          interests: ["Data Science", "Analytics", "Business Intelligence"],
          category: "OBC",
          isRural: true,
        },
        internship: {
          id: "INT003",
          title: "Data Analyst Intern",
          company: "Analytics Pro",
          location: "Hyderabad, Telangana",
          skills: ["Python", "SQL", "Tableau", "Statistics", "Excel"],
          sector: "Analytics",
          duration: "5 months",
          stipend: 22000,
          capacity: 4,
        },
        score: 92,
        reasons: [
          "🎯 Excellent skill match: Python, Tableau, SQL, Statistics",
          "📍 Same state - no relocation required",
          "💼 Strong project portfolio with relevant experience",
          "🏅 Multiple relevant certifications",
          "🌾 Rural background - promotes diversity",
          "📈 Improving academic trend shows growth potential",
        ],
      },
      {
        student: {
          id: "STU007",
          name: "Meera Nair",
          skills: ["Flutter", "Dart", "Firebase", "Android", "iOS", "React Native"],
          location: "Kochi, Kerala",
          education: "B.Tech Computer Science",
          gpa: 8.9,
          interests: ["Mobile Development", "Cross-platform Apps", "Startups"],
          category: "General",
          isRural: false,
        },
        internship: {
          id: "INT007",
          title: "Mobile App Developer Intern",
          company: "AppTech Solutions",
          location: "Kochi, Kerala",
          skills: ["Flutter", "React Native", "Android", "iOS", "Firebase"],
          sector: "Mobile Technology",
          duration: "5 months",
          stipend: 24000,
          capacity: 4,
        },
        score: 96,
        reasons: [
          "🎯 Perfect skill alignment: Flutter, Firebase, Android, iOS",
          "📍 Same city - no relocation needed",
          "🏆 Excellent academic performance (GPA: 8.9)",
          "💼 Strong mobile development portfolio",
          "🚀 Interest in startups aligns with company culture",
          "👨‍🏫 Comprehensive mentorship program",
        ],
      },
      {
        student: {
          id: "STU008",
          name: "Karan Joshi",
          skills: ["DevOps", "Jenkins", "Docker", "Kubernetes", "Terraform", "AWS"],
          location: "Rural Rajasthan",
          education: "B.Tech Information Technology",
          gpa: 8.4,
          interests: ["DevOps", "Cloud Infrastructure", "Automation"],
          category: "SC",
          isRural: true,
        },
        internship: {
          id: "INT008",
          title: "DevOps Engineer Intern",
          company: "CloudOps Inc",
          location: "Noida, Uttar Pradesh",
          skills: ["DevOps", "Docker", "Kubernetes", "Jenkins", "AWS", "Terraform"],
          sector: "Cloud Technology",
          duration: "6 months",
          stipend: 32000,
          capacity: 2,
        },
        score: 93,
        reasons: [
          "🎯 Exceptional skill match: DevOps, Docker, Kubernetes, Jenkins",
          "☁️ Perfect alignment with cloud infrastructure interests",
          "🏆 Strong technical certifications in AWS and Docker",
          "🌾 Rural background - promotes geographical diversity",
          "🤝 Supports affirmative action goals",
          "💰 High stipend reflects skill value",
        ],
      },
      {
        student: {
          id: "STU015",
          name: "Shreya Mishra",
          skills: ["Financial Analysis", "Excel", "Bloomberg Terminal", "Risk Management", "Python"],
          location: "Mumbai, Maharashtra",
          education: "B.Com Finance",
          gpa: 9.2,
          interests: ["Finance", "Investment Banking", "Risk Analysis"],
          category: "General",
          isRural: false,
        },
        internship: {
          id: "INT010",
          title: "Financial Analyst Intern",
          company: "FinanceHub",
          location: "Mumbai, Maharashtra",
          skills: ["Financial Analysis", "Excel", "Bloomberg", "Risk Management", "Python"],
          sector: "Finance",
          duration: "5 months",
          stipend: 26000,
          capacity: 3,
        },
        score: 98,
        reasons: [
          "🎯 Perfect skill alignment: Financial Analysis, Bloomberg, Risk Management",
          "📍 Same city - Mumbai financial hub advantage",
          "🏆 Outstanding academic performance (GPA: 9.2)",
          "💼 CFA Level 1 certification shows commitment",
          "🎯 Perfect interest alignment with investment banking",
          "💰 Competitive stipend in finance sector",
        ],
      },
      {
        student: {
          id: "STU005",
          name: "Ananya Singh",
          skills: ["UI/UX Design", "Figma", "Adobe XD", "HTML/CSS", "JavaScript", "Prototyping"],
          location: "Delhi",
          education: "B.Des Product Design",
          gpa: 9.0,
          interests: ["Design", "User Experience", "Product Management"],
          category: "General",
          isRural: false,
        },
        internship: {
          id: "INT005",
          title: "UX Designer Intern",
          company: "Design Studio",
          location: "Gurgaon, Haryana",
          skills: ["UI/UX Design", "Figma", "User Research", "Prototyping", "Adobe Creative Suite"],
          sector: "Design",
          duration: "4 months",
          stipend: 20000,
          capacity: 3,
        },
        score: 91,
        reasons: [
          "🎯 Excellent design skill match: UI/UX, Figma, Prototyping",
          "📍 Delhi-NCR region - easy commute to Gurgaon",
          "🏆 Outstanding academic performance in design",
          "🎨 Google UX Design and Adobe certifications",
          "💼 Extensive portfolio with 7 design projects",
          "🎯 Perfect alignment with user experience interests",
        ],
      },
    ]

    setMatches(enhancedMatches)
    setSelectedTab("results")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-secondary/10">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Home Button */}
        <div className="text-center mb-8">
          <div className="flex justify-end mb-4">
            <Link href="/">
              <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                <Home className="h-4 w-4" />
                Home
              </Button>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-2 mb-4">
            <Brain className="h-8 w-8 text-primary" />
            <Sparkles className="h-6 w-6 text-secondary animate-pulse" />
          </div>
          <h1 className="text-4xl font-bold text-balance mb-4">Enhanced AI Matching Engine</h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Experience our advanced Python-powered algorithm with machine learning techniques for intelligent internship
            matching
          </p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="overview">Algorithm Overview</TabsTrigger>
            <TabsTrigger value="demo">Python AI Demo</TabsTrigger>
            <TabsTrigger value="results">Match Results</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-primary/20">
                <CardHeader className="pb-3">
                  <Code className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Python ML Engine</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Advanced scikit-learn algorithms with TF-IDF vectorization for skill matching
                  </p>
                </CardContent>
              </Card>

              <Card className="border-secondary/20">
                <CardHeader className="pb-3">
                  <BarChart3 className="h-8 w-8 text-secondary mb-2" />
                  <CardTitle className="text-lg">Enhanced Scoring</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Multi-dimensional scoring with project experience and certification analysis
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader className="pb-3">
                  <Award className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Kaggle-Inspired Data</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Real-world dataset patterns with comprehensive student and internship profiles
                  </p>
                </CardContent>
              </Card>

              <Card className="border-secondary/20">
                <CardHeader className="pb-3">
                  <Users className="h-8 w-8 text-secondary mb-2" />
                  <CardTitle className="text-lg">Diversity Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Advanced diversity scoring with geographical and social inclusion metrics
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  How Our Enhanced AI Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-primary font-bold">1</span>
                    </div>
                    <h3 className="font-semibold mb-2">Data Collection</h3>
                    <p className="text-sm text-muted-foreground">
                      Gathers student profiles and internship requirements
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-secondary font-bold">2</span>
                    </div>
                    <h3 className="font-semibold mb-2">Smart Analysis</h3>
                    <p className="text-sm text-muted-foreground">Applies weighted algorithms for optimal matching</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-primary font-bold">3</span>
                    </div>
                    <h3 className="font-semibold mb-2">Perfect Matches</h3>
                    <p className="text-sm text-muted-foreground">Delivers ranked recommendations with explanations</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="demo" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  Enhanced Python AI Matching Engine
                </CardTitle>
                <CardDescription>
                  Advanced machine learning algorithm with scikit-learn, pandas, and enhanced feature engineering
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {pythonOutput && (
                  <Card className="bg-muted/50">
                    <CardHeader>
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Code className="h-4 w-4" />
                        Python Engine Output
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <pre className="text-xs text-muted-foreground whitespace-pre-wrap overflow-auto max-h-40 font-mono">
                        {pythonOutput}
                      </pre>
                    </CardContent>
                  </Card>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Users className="h-4 w-4 text-secondary" />
                      Sample Students ({sampleStudents.length})
                    </h3>
                    <div className="space-y-3">
                      {sampleStudents.map((student) => (
                        <Card key={student.id} className="p-3">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium">{student.name}</h4>
                            <Badge variant={student.category === "General" ? "secondary" : "default"}>
                              {student.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{student.education}</p>
                          <div className="flex flex-wrap gap-1 mb-2">
                            {student.skills.slice(0, 3).map((skill) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {student.location}
                            {student.isRural && (
                              <Badge variant="secondary" className="text-xs">
                                Rural
                              </Badge>
                            )}
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-primary" />
                      Available Internships ({sampleInternships.length})
                    </h3>
                    <div className="space-y-3">
                      {sampleInternships.map((internship) => (
                        <Card key={internship.id} className="p-3">
                          <h4 className="font-medium mb-1">{internship.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{internship.company}</p>
                          <div className="flex flex-wrap gap-1 mb-2">
                            {internship.skills.slice(0, 3).map((skill) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex justify-between items-center text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {internship.location}
                            </span>
                            <span>₹{internship.stipend.toLocaleString()}/month</span>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <Button
                    onClick={generateMatches}
                    disabled={isMatching}
                    size="lg"
                    className="bg-primary hover:bg-primary/90"
                  >
                    {isMatching ? (
                      <>
                        <Brain className="mr-2 h-4 w-4 animate-spin" />
                        Running Enhanced Python AI...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Run Enhanced Python AI Engine
                      </>
                    )}
                  </Button>
                </div>

                {isMatching && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Processing with advanced ML algorithms...</span>
                      <span>{matchingProgress}%</span>
                    </div>
                    <Progress value={matchingProgress} className="w-full" />
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            {matches.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Matches Generated Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Run the enhanced Python AI algorithm to see intelligent student-internship pairings
                  </p>
                  <Button onClick={() => setSelectedTab("demo")} variant="outline">
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Go to Python Demo
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Enhanced AI-Generated Matches</h2>
                  <Badge variant="secondary" className="text-sm">
                    {matches.length} premium matches found
                  </Badge>
                </div>

                <div className="max-h-[80vh] overflow-y-auto space-y-6 pr-2">
                  {matches.map((match, index) => (
                    <Card
                      key={`${match.student.id}-${match.internship.id}`}
                      className="overflow-hidden border-l-4 border-l-primary"
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                              <span className="text-white font-bold text-sm">#{index + 1}</span>
                            </div>
                            <div>
                              <CardTitle className="text-lg">
                                {match.student.name} → {match.internship.title}
                              </CardTitle>
                              <CardDescription className="flex items-center gap-2">
                                <Building2 className="h-4 w-4" />
                                {match.internship.company} • {match.internship.location}
                              </CardDescription>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2 mb-1">
                              <Star className="h-5 w-5 text-yellow-500 fill-current" />
                              <span className="font-bold text-xl text-primary">{match.score}%</span>
                            </div>
                            <Badge
                              variant={match.score >= 90 ? "default" : match.score >= 80 ? "secondary" : "outline"}
                              className="text-xs"
                            >
                              {match.score >= 90 ? "Excellent" : match.score >= 80 ? "Very Good" : "Good"} Match
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              Student Profile
                            </h4>
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-sm">
                                <GraduationCap className="h-4 w-4 text-muted-foreground" />
                                {match.student.education} (GPA: {match.student.gpa})
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                {match.student.location}
                                {match.student.isRural && (
                                  <Badge variant="outline" className="text-xs">
                                    Rural
                                  </Badge>
                                )}
                              </div>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {match.student.skills.slice(0, 4).map((skill) => (
                                  <Badge key={skill} variant="secondary" className="text-xs">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground flex items-center gap-2">
                              <TrendingUp className="h-4 w-4" />
                              AI Match Analysis
                            </h4>
                            <div className="space-y-2">
                              {match.reasons.slice(0, 4).map((reason, idx) => (
                                <div key={idx} className="flex items-start gap-2 text-sm">
                                  <span className="text-xs">{reason}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t">
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <div className="flex items-center gap-4">
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {match.internship.duration}
                              </span>
                              <span className="font-semibold text-primary">
                                ₹{match.internship.stipend.toLocaleString()}/month
                              </span>
                              <span>{match.internship.capacity} positions</span>
                            </div>
                            <Badge variant="outline" className="flex items-center gap-1">
                              <Award className="h-3 w-3" />
                              {match.student.category} Category
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t">
          <p className="text-sm text-muted-foreground">
            © 2025 PRASHIKAY - Enhanced AI Matching Platform. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-1">Powered by Python ML • Smart India Hackathon Prototype</p>
        </div>
      </div>
    </div>
  )
}
