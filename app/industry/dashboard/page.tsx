"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Bell,
  Building2,
  Users,
  Plus,
  Eye,
  Download,
  Star,
  MapPin,
  CheckCircle,
  XCircle,
  Brain,
  Target,
  TrendingUp,
  Settings,
  LogOut,
  Briefcase,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function IndustryDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    sessionStorage.clear()
    router.push("/login")
  }

  const [notifications] = useState([
    {
      id: 1,
      title: "New Application Received",
      message: "Priya Sharma applied for Frontend Developer position",
      time: "1 hour ago",
      type: "application",
    },
    {
      id: 2,
      title: "Candidate Shortlisted",
      message: "Rahul Kumar has been shortlisted for Data Analytics role",
      time: "3 hours ago",
      type: "shortlist",
    },
    {
      id: 3,
      title: "Internship Deadline Reminder",
      message: "Marketing Intern position closes in 2 days",
      time: "1 day ago",
      type: "deadline",
    },
    {
      id: 4,
      title: "Profile Views Update",
      message: "Your company profile was viewed 45 times this week",
      time: "2 days ago",
      type: "analytics",
    },
  ])

  // Mock data - in real app this would come from API
  const companyData = {
    name: "Tech Mahindra",
    industry: "Information Technology",
    location: "Mumbai, Maharashtra",
    activeInternships: 8,
    totalApplications: 156,
    selectedCandidates: 12,
    completedInternships: 45,
  }

  const internships = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      department: "Engineering",
      location: "Mumbai, MH",
      duration: "6 months",
      stipend: "₹25,000/month",
      capacity: 5,
      applications: 45,
      selected: 3,
      status: "active",
      postedDate: "2024-01-15",
      deadline: "2024-02-15",
      skills: ["React", "JavaScript", "CSS"],
    },
    {
      id: 2,
      title: "Data Analytics Intern",
      department: "Data Science",
      location: "Bangalore, KA",
      duration: "4 months",
      stipend: "₹22,000/month",
      capacity: 3,
      applications: 32,
      selected: 2,
      status: "active",
      postedDate: "2024-01-20",
      deadline: "2024-02-20",
      skills: ["Python", "SQL", "Tableau"],
    },
    {
      id: 3,
      title: "Marketing Intern",
      department: "Marketing",
      location: "Delhi, DL",
      duration: "3 months",
      stipend: "₹18,000/month",
      capacity: 2,
      applications: 28,
      selected: 1,
      status: "closed",
      postedDate: "2024-01-10",
      deadline: "2024-02-10",
      skills: ["Digital Marketing", "Content Creation", "Analytics"],
    },
  ]

  const recommendedCandidates = [
    {
      id: 1,
      name: "Priya Sharma",
      college: "IIT Mumbai",
      degree: "B.Tech Computer Science",
      year: "3rd Year",
      cgpa: "8.5",
      location: "Mumbai, MH",
      skills: ["React", "JavaScript", "Python", "UI/UX"],
      matchScore: 95,
      internshipId: 1,
      internshipTitle: "Frontend Developer Intern",
      appliedDate: "2024-01-25",
      status: "pending",
    },
    {
      id: 2,
      name: "Rahul Kumar",
      college: "NIT Delhi",
      degree: "B.Tech Information Technology",
      year: "Final Year",
      cgpa: "8.2",
      location: "Delhi, DL",
      skills: ["Python", "Data Analysis", "Machine Learning"],
      matchScore: 88,
      internshipId: 2,
      internshipTitle: "Data Analytics Intern",
      appliedDate: "2024-01-22",
      status: "shortlisted",
    },
    {
      id: 3,
      name: "Anita Patel",
      college: "BITS Pilani",
      degree: "B.E Computer Science",
      year: "3rd Year",
      cgpa: "8.7",
      location: "Mumbai, MH",
      skills: ["React", "Node.js", "MongoDB"],
      matchScore: 92,
      internshipId: 1,
      internshipTitle: "Frontend Developer Intern",
      appliedDate: "2024-01-23",
      status: "pending",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "closed":
        return "bg-gray-100 text-gray-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCandidateStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "shortlisted":
        return "bg-blue-100 text-blue-800"
      case "selected":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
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
                  <AvatarFallback className="text-lg">TM</AvatarFallback>
                </Avatar>
                <CardTitle className="text-lg">{companyData.name}</CardTitle>
                <CardDescription>{companyData.industry}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-2" />
                    {companyData.location}
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Active Internships</span>
                      <span className="font-semibold text-primary">{companyData.activeInternships}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Total Applications</span>
                      <span className="font-semibold text-secondary">{companyData.totalApplications}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Selected Candidates</span>
                      <span className="font-semibold text-accent">{companyData.selectedCandidates}</span>
                    </div>
                  </div>

                  <Link href="/industry/post-internship">
                    <Button className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Post New Internship
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Industry Dashboard</h1>
              <p className="text-muted-foreground">Manage your internships and find the best candidates</p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Internships</CardTitle>
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{companyData.activeInternships}</div>
                  <p className="text-xs text-muted-foreground">+2 this month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Applications</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-secondary">{companyData.totalApplications}</div>
                  <p className="text-xs text-muted-foreground">+15 this week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Selected</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-accent">{companyData.selectedCandidates}</div>
                  <p className="text-xs text-muted-foreground">+3 this week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Completed</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{companyData.completedInternships}</div>
                  <p className="text-xs text-muted-foreground">All time</p>
                </CardContent>
              </Card>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">My Internships</TabsTrigger>
                <TabsTrigger value="candidates">Recommended Candidates</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Building2 className="w-5 h-5 mr-2 text-primary" />
                        Posted Internships
                      </span>
                      <Link href="/industry/post-internship">
                        <Button>
                          <Plus className="w-4 h-4 mr-2" />
                          Post New
                        </Button>
                      </Link>
                    </CardTitle>
                    <CardDescription>Manage your internship postings and applications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {internships.map((internship) => (
                        <Card key={internship.id} className="border-l-4 border-l-primary">
                          <CardContent className="pt-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="font-semibold text-lg">{internship.title}</h3>
                                <p className="text-muted-foreground">{internship.department}</p>
                                <div className="flex items-center text-sm text-muted-foreground mt-1">
                                  <MapPin className="w-4 h-4 mr-1" />
                                  {internship.location} • {internship.duration} • {internship.stipend}
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className={getStatusColor(internship.status)}>
                                  {internship.status.charAt(0).toUpperCase() + internship.status.slice(1)}
                                </Badge>
                                <div className="text-sm text-muted-foreground mt-2">
                                  Deadline: {new Date(internship.deadline).toLocaleDateString()}
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {internship.skills.map((skill) => (
                                <Badge key={skill} variant="outline" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>

                            <div className="grid md:grid-cols-3 gap-4 mb-4">
                              <div className="text-center">
                                <div className="text-lg font-semibold text-primary">{internship.capacity}</div>
                                <div className="text-xs text-muted-foreground">Positions</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-semibold text-secondary">{internship.applications}</div>
                                <div className="text-xs text-muted-foreground">Applications</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-semibold text-accent">{internship.selected}</div>
                                <div className="text-xs text-muted-foreground">Selected</div>
                              </div>
                            </div>

                            <div className="flex justify-between items-center">
                              <div className="flex items-center space-x-2">
                                <Progress
                                  value={(internship.selected / internship.capacity) * 100}
                                  className="w-24 h-2"
                                />
                                <span className="text-xs text-muted-foreground">
                                  {internship.selected}/{internship.capacity} filled
                                </span>
                              </div>
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline">
                                  <Eye className="w-4 h-4 mr-1" />
                                  View Applications
                                </Button>
                                <Button size="sm" variant="outline">
                                  Edit
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="candidates" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Brain className="w-5 h-5 mr-2 text-primary" />
                      AI-Recommended Candidates
                    </CardTitle>
                    <CardDescription>
                      Top candidates matched to your internship requirements using AI algorithms
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recommendedCandidates.map((candidate) => (
                        <Card key={candidate.id} className="border-l-4 border-l-secondary">
                          <CardContent className="pt-6">
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex items-start space-x-4">
                                <Avatar className="w-12 h-12">
                                  <AvatarImage src="/placeholder.svg?height=48&width=48" />
                                  <AvatarFallback>
                                    {candidate.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <h3 className="font-semibold text-lg">{candidate.name}</h3>
                                  <p className="text-muted-foreground">{candidate.college}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {candidate.degree} • {candidate.year} • CGPA: {candidate.cgpa}
                                  </p>
                                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                                    <MapPin className="w-4 h-4 mr-1" />
                                    {candidate.location}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="flex items-center mb-2">
                                  <Target className="w-4 h-4 mr-1 text-primary" />
                                  <span className="font-semibold text-primary">{candidate.matchScore}% Match</span>
                                </div>
                                <Badge className={getCandidateStatusColor(candidate.status)}>
                                  {candidate.status.charAt(0).toUpperCase() + candidate.status.slice(1)}
                                </Badge>
                              </div>
                            </div>

                            <div className="mb-4">
                              <p className="text-sm font-medium mb-2">Applied for: {candidate.internshipTitle}</p>
                              <div className="flex flex-wrap gap-2">
                                {candidate.skills.map((skill) => (
                                  <Badge key={skill} variant="secondary" className="text-xs">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">
                                Applied: {new Date(candidate.appliedDate).toLocaleDateString()}
                              </span>
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline">
                                  <Download className="w-4 h-4 mr-1" />
                                  Resume
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Eye className="w-4 h-4 mr-1" />
                                  View Profile
                                </Button>
                                {candidate.status === "pending" && (
                                  <>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="text-green-600 hover:bg-green-50 bg-transparent"
                                    >
                                      <CheckCircle className="w-4 h-4 mr-1" />
                                      Shortlist
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="text-red-600 hover:bg-red-50 bg-transparent"
                                    >
                                      <XCircle className="w-4 h-4 mr-1" />
                                      Reject
                                    </Button>
                                  </>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <TrendingUp className="w-5 h-5 mr-2 text-secondary" />
                        Application Trends
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>This Month</span>
                            <span className="font-semibold">156 applications</span>
                          </div>
                          <Progress value={78} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-1">+25% from last month</p>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Selection Rate</span>
                            <span className="font-semibold">7.7%</span>
                          </div>
                          <Progress value={77} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-1">Above industry average</p>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Time to Fill</span>
                            <span className="font-semibold">12 days avg</span>
                          </div>
                          <Progress value={60} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-1">-3 days from last quarter</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Users className="w-5 h-5 mr-2 text-accent" />
                        Candidate Insights
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Top Skills in Applications</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>JavaScript</span>
                              <span>45%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Python</span>
                              <span>38%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>React</span>
                              <span>32%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Geographic Distribution</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Mumbai</span>
                              <span>35%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Delhi</span>
                              <span>28%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Bangalore</span>
                              <span>22%</span>
                            </div>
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
