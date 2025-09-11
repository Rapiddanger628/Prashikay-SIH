"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Bell,
  Shield,
  Users,
  Building2,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Brain,
  Target,
  Settings,
  LogOut,
  Search,
  Download,
  Eye,
  Edit,
  BarChart3,
  PieChart,
  MapPin,
  Award,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    sessionStorage.clear()
    router.push("/login")
  }

  const [notifications] = useState([
    {
      id: 1,
      title: "System Performance Alert",
      message: "AI matching engine response time increased by 15%",
      time: "30 minutes ago",
      type: "system",
    },
    {
      id: 2,
      title: "Policy Compliance Update",
      message: "SC category representation exceeded 15% target",
      time: "2 hours ago",
      type: "policy",
    },
    {
      id: 3,
      title: "New Registration Spike",
      message: "47 new student registrations today",
      time: "4 hours ago",
      type: "registration",
    },
    {
      id: 4,
      title: "Industry Partner Added",
      message: "Reliance Industries joined the platform",
      time: "1 day ago",
      type: "partner",
    },
  ])

  // Mock data - in real app this would come from API
  const systemStats = {
    totalStudents: 10247,
    totalIndustries: 523,
    activeInternships: 1456,
    completedMatches: 8934,
    pendingApplications: 2341,
    successRate: 87.5,
    ruralStudents: 3074,
    aspirationalDistricts: 156,
  }

  const recentMatches = [
    {
      id: 1,
      studentName: "Priya Sharma",
      studentCollege: "IIT Mumbai",
      companyName: "Tech Mahindra",
      position: "Frontend Developer Intern",
      matchScore: 95,
      status: "matched",
      location: "Mumbai, MH",
      category: "General",
      isRural: false,
      matchDate: "2024-01-25",
    },
    {
      id: 2,
      studentName: "Rahul Kumar",
      studentCollege: "NIT Patna",
      companyName: "Wipro",
      position: "Data Analytics Intern",
      matchScore: 88,
      status: "pending",
      location: "Patna, BR",
      category: "OBC",
      isRural: true,
      matchDate: "2024-01-24",
    },
    {
      id: 3,
      studentName: "Anita Patel",
      studentCollege: "BITS Pilani",
      companyName: "Infosys",
      position: "UI/UX Design Intern",
      matchScore: 92,
      status: "matched",
      location: "Ahmedabad, GJ",
      category: "General",
      isRural: false,
      matchDate: "2024-01-23",
    },
  ]

  const policyMetrics = [
    {
      category: "Rural Students",
      target: 30,
      current: 29.8,
      total: 3074,
      status: "on-track",
    },
    {
      category: "Aspirational Districts",
      target: 15,
      current: 14.2,
      total: 1456,
      status: "on-track",
    },
    {
      category: "SC Category",
      target: 15,
      current: 16.1,
      total: 1649,
      status: "exceeded",
    },
    {
      category: "ST Category",
      target: 7.5,
      current: 8.2,
      total: 840,
      status: "exceeded",
    },
    {
      category: "OBC Category",
      target: 27,
      current: 26.8,
      total: 2746,
      status: "on-track",
    },
  ]

  const systemAlerts = [
    {
      id: 1,
      type: "warning",
      title: "Low Application Rate",
      message: "Applications from aspirational districts are 12% below target this month",
      timestamp: "2 hours ago",
      severity: "medium",
    },
    {
      id: 2,
      type: "success",
      title: "Policy Target Met",
      message: "SC category representation has exceeded the 15% target",
      timestamp: "1 day ago",
      severity: "low",
    },
    {
      id: 3,
      type: "error",
      title: "System Performance",
      message: "AI matching engine response time increased by 15%",
      timestamp: "3 hours ago",
      severity: "high",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "matched":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPolicyStatusColor = (status: string) => {
    switch (status) {
      case "exceeded":
        return "text-green-600"
      case "on-track":
        return "text-blue-600"
      case "below-target":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "error":
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return <AlertTriangle className="w-4 h-4 text-gray-500" />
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
              <span className="text-xl font-bold text-foreground">PRASHIKAY - Admin</span>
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
                    <h3 className="font-semibold text-sm mb-2">System Updates</h3>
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
                    <Shield className="w-8 h-8" />
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-lg">System Administrator</CardTitle>
                <CardDescription>PM Internship Scheme</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">System Health</span>
                      <span className="font-semibold text-green-600">98.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Active Users</span>
                      <span className="font-semibold text-primary">10,770</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Daily Matches</span>
                      <span className="font-semibold text-secondary">156</span>
                    </div>
                  </div>

                  <Button className="w-full bg-transparent" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export Reports
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* System Alerts */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-base">System Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {systemAlerts.slice(0, 3).map((alert) => (
                    <div key={alert.id} className="flex items-start space-x-3 p-2 rounded-lg bg-muted/50">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{alert.title}</p>
                        <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">Monitor and manage the PM Internship Scheme</p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{systemStats.totalStudents.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">+12% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Industry Partners</CardTitle>
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-secondary">{systemStats.totalIndustries}</div>
                  <p className="text-xs text-muted-foreground">+8% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Internships</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-accent">{systemStats.activeInternships}</div>
                  <p className="text-xs text-muted-foreground">+15% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{systemStats.successRate}%</div>
                  <p className="text-xs text-muted-foreground">+2.3% from last month</p>
                </CardContent>
              </Card>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="matches">Matches</TabsTrigger>
                <TabsTrigger value="policies">Policies</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <BarChart3 className="w-5 h-5 mr-2 text-primary" />
                        Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">New Registrations Today</span>
                          <span className="font-semibold text-primary">47</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Matches Created Today</span>
                          <span className="font-semibold text-secondary">23</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Applications Submitted</span>
                          <span className="font-semibold text-accent">89</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Internships Posted</span>
                          <span className="font-semibold text-primary">12</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <PieChart className="w-5 h-5 mr-2 text-secondary" />
                        Geographic Distribution
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Maharashtra</span>
                          <span className="font-semibold">22%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Karnataka</span>
                          <span className="font-semibold">18%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Tamil Nadu</span>
                          <span className="font-semibold">15%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Delhi</span>
                          <span className="font-semibold">12%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Others</span>
                          <span className="font-semibold">33%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>System Alerts & Notifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {systemAlerts.map((alert) => (
                        <div key={alert.id} className="flex items-start space-x-4 p-4 border rounded-lg">
                          {getAlertIcon(alert.type)}
                          <div className="flex-1">
                            <h4 className="font-medium">{alert.title}</h4>
                            <p className="text-sm text-muted-foreground">{alert.message}</p>
                            <p className="text-xs text-muted-foreground mt-1">{alert.timestamp}</p>
                          </div>
                          <Badge variant={alert.severity === "high" ? "destructive" : "secondary"}>
                            {alert.severity}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="matches" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Brain className="w-5 h-5 mr-2 text-primary" />
                        Student-Industry Matches
                      </span>
                      <div className="flex space-x-2">
                        <div className="flex items-center space-x-2">
                          <Search className="w-4 h-4 text-muted-foreground" />
                          <Input
                            placeholder="Search matches..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-48"
                          />
                        </div>
                        <Select value={filterStatus} onValueChange={setFilterStatus}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="matched">Matched</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardTitle>
                    <CardDescription>Monitor and oversee all student-industry matches</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentMatches.map((match) => (
                        <Card key={match.id} className="border-l-4 border-l-primary">
                          <CardContent className="pt-6">
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex items-start space-x-4">
                                <Avatar className="w-10 h-10">
                                  <AvatarImage src="/placeholder.svg?height=40&width=40" />
                                  <AvatarFallback>
                                    {match.studentName
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <h3 className="font-semibold">{match.studentName}</h3>
                                  <p className="text-sm text-muted-foreground">{match.studentCollege}</p>
                                  <div className="flex items-center space-x-4 mt-1">
                                    <Badge variant="outline" className="text-xs">
                                      {match.category}
                                    </Badge>
                                    {match.isRural && (
                                      <Badge variant="secondary" className="text-xs">
                                        Rural
                                      </Badge>
                                    )}
                                    <div className="flex items-center text-xs text-muted-foreground">
                                      <MapPin className="w-3 h-3 mr-1" />
                                      {match.location}
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="flex items-center mb-2">
                                  <Target className="w-4 h-4 mr-1 text-primary" />
                                  <span className="font-semibold text-primary">{match.matchScore}% Match</span>
                                </div>
                                <Badge className={getStatusColor(match.status)}>
                                  {match.status.charAt(0).toUpperCase() + match.status.slice(1)}
                                </Badge>
                              </div>
                            </div>

                            <div className="bg-muted/50 p-3 rounded-lg mb-4">
                              <p className="text-sm font-medium">{match.position}</p>
                              <p className="text-sm text-muted-foreground">{match.companyName}</p>
                            </div>

                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">
                                Matched: {new Date(match.matchDate).toLocaleDateString()}
                              </span>
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline">
                                  <Eye className="w-4 h-4 mr-1" />
                                  View Details
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Edit className="w-4 h-4 mr-1" />
                                  Manage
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

              <TabsContent value="policies" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Award className="w-5 h-5 mr-2 text-primary" />
                      Affirmative Action Policies
                    </CardTitle>
                    <CardDescription>Monitor compliance with reservation and inclusion policies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {policyMetrics.map((metric) => (
                        <div key={metric.category} className="space-y-3">
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-medium">{metric.category}</h4>
                              <p className="text-sm text-muted-foreground">
                                Target: {metric.target}% | Current: {metric.current}% | Total: {metric.total}
                              </p>
                            </div>
                            <Badge className={getPolicyStatusColor(metric.status)}>
                              {metric.status.replace("-", " ")}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Progress</span>
                              <span>{metric.current}%</span>
                            </div>
                            <Progress value={(metric.current / metric.target) * 100} className="h-2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Rural & Aspirational Districts</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Rural Students</span>
                          <span className="font-semibold text-primary">{systemStats.ruralStudents}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Aspirational Districts</span>
                          <span className="font-semibold text-secondary">{systemStats.aspirationalDistricts}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Rural Match Rate</span>
                          <span className="font-semibold text-accent">84.2%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Policy Recommendations</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                          <div>
                            <p className="text-sm font-medium">Increase outreach in Bihar and Odisha</p>
                            <p className="text-xs text-muted-foreground">Low application rates from these states</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                          <div>
                            <p className="text-sm font-medium">Focus on STEM programs for SC/ST students</p>
                            <p className="text-xs text-muted-foreground">Higher success rates in technical roles</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                          <div>
                            <p className="text-sm font-medium">Partner with more rural colleges</p>
                            <p className="text-xs text-muted-foreground">Expand reach in tier-3 cities</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Match Success Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-primary mb-2">87.5%</div>
                      <Progress value={87.5} className="h-2 mb-2" />
                      <p className="text-xs text-muted-foreground">+2.3% from last month</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Average Match Score</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-secondary mb-2">89.2</div>
                      <Progress value={89.2} className="h-2 mb-2" />
                      <p className="text-xs text-muted-foreground">+1.8 from last month</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Time to Match</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-accent mb-2">2.3 days</div>
                      <Progress value={76} className="h-2 mb-2" />
                      <p className="text-xs text-muted-foreground">-0.5 days from last month</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-medium mb-4">Top Performing States</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Karnataka</span>
                            <span className="font-semibold">92.1%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Maharashtra</span>
                            <span className="font-semibold">89.7%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Tamil Nadu</span>
                            <span className="font-semibold">88.4%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Delhi</span>
                            <span className="font-semibold">87.9%</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-4">Top Industry Sectors</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Information Technology</span>
                            <span className="font-semibold">34.2%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Financial Services</span>
                            <span className="font-semibold">18.7%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Manufacturing</span>
                            <span className="font-semibold">15.3%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Healthcare</span>
                            <span className="font-semibold">12.1%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
