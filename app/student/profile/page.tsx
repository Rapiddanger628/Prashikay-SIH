"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Brain,
  ArrowLeft,
  Plus,
  X,
  Upload,
  Save,
  MapPin,
  GraduationCap,
  Briefcase,
  Target,
  Settings,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

export default function StudentProfile() {
  const [activeTab, setActiveTab] = useState("personal")
  const [skills, setSkills] = useState<string[]>([])
  const [newSkill, setNewSkill] = useState("")
  const [interests, setInterests] = useState<string[]>([])
  const [locations, setLocations] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const router = useRouter()

  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    category: "",
    address: "",
    bio: "",
    college: "",
    degree: "",
    branch: "",
    year: "",
    cgpa: "",
    graduationYear: "",
    experience: "",
    projects: "",
    certifications: "",
    languages: [] as string[],
    preferredSectors: [] as string[],
    preferredRoles: [] as string[],
    salaryExpectation: "",
    workMode: "",
  })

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

        // Get user profile and student data
        const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()
        const { data: student } = await supabase.from("students").select("*").eq("id", user.id).single()

        if (profile || student) {
          setProfileData({
            name: profile?.full_name || student?.full_name || "",
            email: user.email || "",
            phone: student?.phone || "",
            dateOfBirth: student?.date_of_birth || "",
            gender: student?.gender || "",
            category: student?.category || "",
            address: student?.address || "",
            bio: student?.bio || "",
            college: student?.college || "",
            degree: student?.degree || "",
            branch: student?.branch || "",
            year: student?.year || "",
            cgpa: student?.cgpa || "",
            graduationYear: student?.graduation_year || "",
            experience: student?.experience || "",
            projects: student?.projects || "",
            certifications: student?.certifications || "",
            languages: student?.languages || [],
            preferredSectors: student?.preferred_sectors || [],
            preferredRoles: student?.preferred_roles || [],
            salaryExpectation: student?.salary_expectation || "",
            workMode: student?.work_mode || "",
          })

          setSkills(student?.skills || [])
          setInterests(student?.interests || [])
          setLocations(student?.preferred_locations || [])
        }
      } catch (error) {
        console.error("Error fetching user data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [router])

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()])
      setNewSkill("")
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove))
  }

  const handleInputChange = (field: string, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const supabase = createClient()

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/login")
        return
      }

      // Update profiles table
      await supabase.from("profiles").upsert({
        id: user.id,
        full_name: profileData.name,
        user_type: "student",
        updated_at: new Date().toISOString(),
      })

      // Update students table
      await supabase.from("students").upsert({
        id: user.id,
        full_name: profileData.name,
        phone: profileData.phone,
        date_of_birth: profileData.dateOfBirth,
        gender: profileData.gender,
        category: profileData.category,
        address: profileData.address,
        bio: profileData.bio,
        college: profileData.college,
        degree: profileData.degree,
        branch: profileData.branch,
        year: profileData.year,
        cgpa: profileData.cgpa,
        graduation_year: profileData.graduationYear,
        experience: profileData.experience,
        projects: profileData.projects,
        certifications: profileData.certifications,
        languages: profileData.languages,
        preferred_sectors: profileData.preferredSectors,
        preferred_roles: profileData.preferredRoles,
        salary_expectation: profileData.salaryExpectation,
        work_mode: profileData.workMode,
        skills: skills,
        interests: interests,
        preferred_locations: locations,
        updated_at: new Date().toISOString(),
      })

      alert("Profile saved successfully!")
    } catch (error) {
      console.error("Error saving profile:", error)
      alert("Error saving profile. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Brain className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading your profile...</p>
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
            <div className="flex items-center space-x-4">
              <Link href="/student/dashboard" className="flex items-center text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">Profile Settings</span>
              </div>
            </div>
            <Button onClick={handleSave} disabled={saving}>
              <Save className="w-4 h-4 mr-2" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Profile Settings</h1>
            <p className="text-muted-foreground">Manage your profile information and preferences</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="education">Education</TabsTrigger>
              <TabsTrigger value="skills">Skills & Interests</TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="w-5 h-5 mr-2" />
                    Personal Information
                  </CardTitle>
                  <CardDescription>Update your basic personal details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-6">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src="/placeholder.svg?height=96&width=96" />
                      <AvatarFallback className="text-2xl">
                        {profileData.name
                          ? profileData.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .toUpperCase()
                          : "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Photo
                      </Button>
                      <p className="text-sm text-muted-foreground mt-2">JPG, PNG up to 2MB</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={profileData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={profileData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        disabled
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        placeholder="Enter your phone number"
                        value={profileData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dob">Date of Birth</Label>
                      <Input
                        id="dob"
                        type="date"
                        value={profileData.dateOfBirth}
                        onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender</Label>
                      <Select value={profileData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={profileData.category}
                        onValueChange={(value) => handleInputChange("category", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General</SelectItem>
                          <SelectItem value="obc">OBC</SelectItem>
                          <SelectItem value="sc">SC</SelectItem>
                          <SelectItem value="st">ST</SelectItem>
                          <SelectItem value="ews">EWS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                      id="address"
                      placeholder="Enter your address"
                      value={profileData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      placeholder="Tell us about yourself..."
                      value={profileData.bio}
                      onChange={(e) => handleInputChange("bio", e.target.value)}
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="education" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <GraduationCap className="w-5 h-5 mr-2" />
                    Education Details
                  </CardTitle>
                  <CardDescription>Add your educational background</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="college">College/University</Label>
                      <Input
                        id="college"
                        placeholder="Enter your college name"
                        value={profileData.college}
                        onChange={(e) => handleInputChange("college", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="degree">Degree</Label>
                      <Select value={profileData.degree} onValueChange={(value) => handleInputChange("degree", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select degree" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Bachelor of Technology">Bachelor of Technology</SelectItem>
                          <SelectItem value="Bachelor of Engineering">Bachelor of Engineering</SelectItem>
                          <SelectItem value="Bachelor of Science">Bachelor of Science</SelectItem>
                          <SelectItem value="Bachelor of Commerce">Bachelor of Commerce</SelectItem>
                          <SelectItem value="Bachelor of Arts">Bachelor of Arts</SelectItem>
                          <SelectItem value="Master of Technology">Master of Technology</SelectItem>
                          <SelectItem value="Master of Science">Master of Science</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="branch">Branch/Specialization</Label>
                      <Input
                        id="branch"
                        placeholder="Enter your branch"
                        value={profileData.branch}
                        onChange={(e) => handleInputChange("branch", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="year">Current Year</Label>
                      <Select value={profileData.year} onValueChange={(value) => handleInputChange("year", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1st Year">1st Year</SelectItem>
                          <SelectItem value="2nd Year">2nd Year</SelectItem>
                          <SelectItem value="3rd Year">3rd Year</SelectItem>
                          <SelectItem value="4th Year">4th Year</SelectItem>
                          <SelectItem value="Final Year">Final Year</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cgpa">CGPA/Percentage</Label>
                      <Input
                        id="cgpa"
                        placeholder="Enter your CGPA"
                        value={profileData.cgpa}
                        onChange={(e) => handleInputChange("cgpa", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="graduationYear">Expected Graduation</Label>
                      <Input
                        id="graduationYear"
                        type="number"
                        placeholder="Enter graduation year"
                        value={profileData.graduationYear}
                        onChange={(e) => handleInputChange("graduationYear", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="projects">Projects</Label>
                    <Textarea
                      id="projects"
                      placeholder="Describe your key projects..."
                      value={profileData.projects}
                      onChange={(e) => handleInputChange("projects", e.target.value)}
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="certifications">Certifications</Label>
                    <Textarea
                      id="certifications"
                      placeholder="List your certifications..."
                      value={profileData.certifications}
                      onChange={(e) => handleInputChange("certifications", e.target.value)}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="skills" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="w-5 h-5 mr-2" />
                    Skills & Interests
                  </CardTitle>
                  <CardDescription>Add your technical skills and areas of interest</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-base font-medium">Technical Skills</Label>
                    <p className="text-sm text-muted-foreground mb-4">
                      Add skills that are relevant to your field of study
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-sm">
                          {skill}
                          <button
                            onClick={() => removeSkill(skill)}
                            className="ml-2 hover:text-destructive"
                            type="button"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add a skill..."
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && addSkill()}
                      />
                      <Button onClick={addSkill} variant="outline">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-medium">Areas of Interest</Label>
                    <p className="text-sm text-muted-foreground mb-4">Select sectors you're interested in</p>
                    <div className="grid md:grid-cols-3 gap-4">
                      {[
                        "Technology",
                        "Finance",
                        "Healthcare",
                        "Education",
                        "Manufacturing",
                        "Retail",
                        "Media",
                        "Government",
                        "Non-Profit",
                      ].map((sector) => (
                        <div key={sector} className="flex items-center space-x-2">
                          <Checkbox
                            id={sector}
                            checked={interests.includes(sector)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setInterests([...interests, sector])
                              } else {
                                setInterests(interests.filter((i) => i !== sector))
                              }
                            }}
                          />
                          <Label htmlFor={sector}>{sector}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Experience (Optional)</Label>
                    <Textarea
                      id="experience"
                      placeholder="Describe any work experience, internships, or volunteer work..."
                      value={profileData.experience}
                      onChange={(e) => handleInputChange("experience", e.target.value)}
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="preferences" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="w-5 h-5 mr-2" />
                    Internship Preferences
                  </CardTitle>
                  <CardDescription>Set your preferences to get better matches</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-base font-medium">Preferred Locations</Label>
                    <p className="text-sm text-muted-foreground mb-4">Cities where you'd like to work</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {locations.map((location) => (
                        <Badge key={location} variant="outline" className="text-sm">
                          <MapPin className="w-3 h-3 mr-1" />
                          {location}
                          <button
                            onClick={() => setLocations(locations.filter((l) => l !== location))}
                            className="ml-2 hover:text-destructive"
                            type="button"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="salary">Expected Stipend (₹/month)</Label>
                      <Select
                        value={profileData.salaryExpectation}
                        onValueChange={(value) => handleInputChange("salaryExpectation", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select salary range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10000-20000">₹10,000 - ₹20,000</SelectItem>
                          <SelectItem value="20000-30000">₹20,000 - ₹30,000</SelectItem>
                          <SelectItem value="30000-40000">₹30,000 - ₹40,000</SelectItem>
                          <SelectItem value="40000+">₹40,000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="workMode">Work Mode</Label>
                      <Select
                        value={profileData.workMode}
                        onValueChange={(value) => handleInputChange("workMode", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select work mode" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="onsite">On-site</SelectItem>
                          <SelectItem value="remote">Remote</SelectItem>
                          <SelectItem value="hybrid">Hybrid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-medium">Preferred Roles</Label>
                    <p className="text-sm text-muted-foreground mb-4">Types of roles you're interested in</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        "Software Developer",
                        "Data Analyst",
                        "UI/UX Designer",
                        "Marketing Intern",
                        "Business Analyst",
                        "Content Writer",
                        "Research Assistant",
                        "Product Manager",
                      ].map((role) => (
                        <div key={role} className="flex items-center space-x-2">
                          <Checkbox
                            id={role}
                            checked={profileData.preferredRoles.includes(role)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                handleInputChange("preferredRoles", [...profileData.preferredRoles, role].join(","))
                              } else {
                                handleInputChange(
                                  "preferredRoles",
                                  profileData.preferredRoles.filter((r) => r !== role).join(","),
                                )
                              }
                            }}
                          />
                          <Label htmlFor={role}>{role}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
