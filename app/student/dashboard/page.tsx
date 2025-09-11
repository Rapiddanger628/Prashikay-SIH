"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Bell,
  BookOpen,
  Briefcase,
  MapPin,
  Star,
  TrendingUp,
  User,
  Settings,
  LogOut,
  Brain,
  Target,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [userData, setUserData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const supabase = createClient()

        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser()

        if (authError || !user) {
          router.push("/login")
          return
        }

        // Get user profile data
        const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()
        const { data: student } = await supabase.from("students").select("*").eq("id", user.id).single()

        setUserData({
          id: user.id,
          email: user.email,
          name: profile?.full_name || student?.full_name || "Student",
          userType: profile?.user_type || "student",
          ...student,
        })
      } catch (error) {
        console.error("Error fetching user data:", error)
        router.push("/login")
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [router])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/login")
  }

  const [notifications] = useState([
    {
      id: 1,
      title: "New Internship Match",
      message: "Tech Mahindra has a 95% match for you!",
      time: "2 hours ago",
      type: "match",
    },
    {
      id: 2,
      title: "Application Update",
      message: "Your Wipro application is under review",
      time: "1 day ago",
      type: "update",
    },
    {
      id: 3,
      title: "Interview Scheduled",
      message: "Infosys interview on Feb 20, 2024",
      time: "2 days ago",
      type: "interview",
    },
    {
      id: 4,
      title: "Profile Completion",
      message: "Add 3 more skills to improve matches",
      time: "3 days ago",
      type: "profile",
    },
  ])

  const studentData = {
    name: userData?.name || "Student",
    email: userData?.email || "student@email.com",
    profileCompletion: 85,
    location: userData?.location || "Mumbai, Maharashtra",
    skills: userData?.skills || ["React", "JavaScript", "Python", "Data Analysis", "UI/UX Design"],
    interests: userData?.interests || ["Technology", "Finance", "Healthcare"],
    applications: userData?.applications || 12,
    interviews: userData?.interviews || 3,
    offers: userData?.offers || 1,
  }

  const recommendations = [
    {
      id: 1,
      company: "Tech Mahindra",
      position: "Frontend Developer Intern",
      location: "Mumbai, MH",
      duration: "6 months",
      stipend: "₹25,000/month",
      matchScore: 95,
      skills: ["React", "JavaScript", "CSS"],
      deadline: "2024-02-15",
      status: "recommended",
    },
    {
      id: 2,
      company: "HDFC Bank",
      position: "Data Analytics Intern",
      location: "Mumbai, MH",
      duration: "4 months",
      stipend: "₹20,000/month",
      matchScore: 88,
      skills: ["Python", "Data Analysis", "SQL"],
      deadline: "2024-02-20",
      status: "recommended",
    },
    {
      id: 3,
      company: "Wipro",
      position: "UI/UX Design Intern",
      location: "Bangalore, KA",
      duration: "5 months",
      stipend: "₹22,000/month",
      matchScore: 82,
      skills: ["UI/UX Design", "Figma", "User Research"],
      deadline: "2024-02-25",
      status: "applied",
    },
  ]

  const applications = [
    {
      id: 1,
      company: "Wipro",
      position: "UI/UX Design Intern",
      appliedDate: "2024-01-15",
      status: "under_review",
    },
    {
      id: 2,
      company: "Infosys",
      position: "Software Developer Intern",
      appliedDate: "2024-01-10",
      status: "interview_scheduled",
    },
    {
      id: 3,
      company: "TCS",
      position: "Business Analyst Intern",
      appliedDate: "2024-01-05",
      status: "offer_received",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "under_review":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "interview_scheduled":
        return <AlertCircle className="w-4 h-4 text-blue-500" />
      case "offer_received":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      default:
        return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "under_review":
        return "Under Review"
      case "interview_scheduled":
        return "Interview Scheduled"
      case "offer_received":
        return "Offer Received"
      default:
        return "Applied"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Brain className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">PRASHIKAY</span>
            </Link>
            <div className="flex items-center space-x-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="relative">
                    <Bell className="w-4 h-4" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full text-xs flex items-center justify-center text-primary-foreground">
                      {notifications.length > 9 ? "9+" : notifications.length}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <div className="p-2">
                    <h3 className="font-semibold text-sm mb-2">Recent Updates</h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {notifications.map((notification) => (
                        <DropdownMenuItem key={notification.id} className="flex-col items-start p-3 cursor-pointer">
                          <div className="flex justify-between w-full items-start">
                            <div className="flex-1">
                              <p className="font-medium text-sm">{notification.title}</p>
                              <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                            </div>
                            <span className="text-xs text-muted-foreground ml-2">{notification.time}</span>
                          </div>
                        </DropdownMenuItem>
                      ))}
                    </div>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>

              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader className="text-center">
                <Avatar className="w-20 h-20 mx-auto mb-4">
                  <AvatarImage src="/placeholder.svg?height=80&width=80" />
                  <AvatarFallback className="text-lg">
                    {studentData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-lg">{studentData.name}</CardTitle>
                <CardDescription>{studentData.email}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Profile Completion</span>
                      <span>{studentData.profileCompletion}%</span>
                    </div>
                    <Progress value={studentData.profileCompletion} className="h-2" />
                  </div>

                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-2" />
                    {studentData.location}
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Top Skills</h4>
                    <div className="flex flex-wrap gap-1">
                      {studentData.skills.slice(0, 3).map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Link href="/student/profile">
                    <Button variant="outline" className="w-full bg-transparent">
                      <User className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {studentData.name}!</h1>
              <p className="text-muted-foreground">Here's your personalized internship dashboard</p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Applications</CardTitle>
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{studentData.applications}</div>
                  <p className="text-xs text-muted-foreground">+2 from last week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Interviews</CardTitle>
                  <User className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-secondary">{studentData.interviews}</div>
                  <p className="text-xs text-muted-foreground">+1 scheduled</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Offers</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-accent">{studentData.offers}</div>
                  <p className="text-xs text-muted-foreground">Congratulations!</p>
                </CardContent>
              </Card>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Recommendations</TabsTrigger>
                <TabsTrigger value="applications">My Applications</TabsTrigger>
                <TabsTrigger value="progress">Progress</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Brain className="w-5 h-5 mr-2 text-primary" />
                      AI-Powered Recommendations
                    </CardTitle>
                    <CardDescription>
                      Personalized internship matches based on your skills and preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recommendations.map((rec) => (
                        <Card key={rec.id} className="border-l-4 border-l-primary">
                          <CardContent className="pt-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="font-semibold text-lg">{rec.position}</h3>
                                <p className="text-muted-foreground">{rec.company}</p>
                                <div className="flex items-center text-sm text-muted-foreground mt-1">
                                  <MapPin className="w-4 h-4 mr-1" />
                                  {rec.location} • {rec.duration} • {rec.stipend}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="flex items-center mb-2">
                                  <Target className="w-4 h-4 mr-1 text-primary" />
                                  <span className="font-semibold text-primary">{rec.matchScore}% Match</span>
                                </div>
                                <Badge variant={rec.status === "applied" ? "secondary" : "default"}>
                                  {rec.status === "applied" ? "Applied" : "Recommended"}
                                </Badge>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {rec.skills.map((skill) => (
                                <Badge key={skill} variant="outline" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">
                                Deadline: {new Date(rec.deadline).toLocaleDateString()}
                              </span>
                              <Button size="sm" disabled={rec.status === "applied"}>
                                {rec.status === "applied" ? "Applied" : "Apply Now"}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="applications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Application Status</CardTitle>
                    <CardDescription>Track your internship applications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {applications.map((app) => (
                        <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            {getStatusIcon(app.status)}
                            <div>
                              <h4 className="font-medium">{app.position}</h4>
                              <p className="text-sm text-muted-foreground">{app.company}</p>
                              <p className="text-xs text-muted-foreground">
                                Applied: {new Date(app.appliedDate).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <Badge variant="outline">{getStatusText(app.status)}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="progress" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <TrendingUp className="w-5 h-5 mr-2 text-secondary" />
                        Profile Strength
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Skills Added</span>
                            <span>5/10</span>
                          </div>
                          <Progress value={50} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Education Details</span>
                            <span>Complete</span>
                          </div>
                          <Progress value={100} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Preferences Set</span>
                            <span>3/5</span>
                          </div>
                          <Progress value={60} className="h-2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <BookOpen className="w-5 h-5 mr-2 text-accent" />
                        Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                          <div>
                            <p className="text-sm font-medium">Add more skills</p>
                            <p className="text-xs text-muted-foreground">
                              Adding 3-5 more skills can improve your match score by 15%
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                          <div>
                            <p className="text-sm font-medium">Complete your portfolio</p>
                            <p className="text-xs text-muted-foreground">Upload projects to showcase your abilities</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                          <div>
                            <p className="text-sm font-medium">Set location preferences</p>
                            <p className="text-xs text-muted-foreground">
                              Help us find internships in your preferred cities
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
