"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Brain, ArrowLeft, Plus, X, Save, Building2 } from "lucide-react"
import Link from "next/link"

export default function PostInternship() {
  const [skills, setSkills] = useState<string[]>([])
  const [newSkill, setNewSkill] = useState("")
  const [benefits, setBenefits] = useState<string[]>([])

  const [internshipData, setInternshipData] = useState({
    title: "",
    department: "",
    description: "",
    responsibilities: "",
    requirements: "",
    location: "",
    workMode: "",
    duration: "",
    startDate: "",
    endDate: "",
    applicationDeadline: "",
    capacity: "",
    stipend: "",
    currency: "INR",
    stipendType: "monthly",
    category: "",
    experienceLevel: "",
    educationLevel: "",
    minimumCGPA: "",
    ageLimit: "",
    preferredGender: "",
    accommodationProvided: false,
    transportationProvided: false,
    certificateProvided: true,
    fullTimeOpportunity: false,
  })

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()])
      setNewSkill("")
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove))
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setInternshipData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Posting internship:", { ...internshipData, skills, benefits })
    alert("Internship posted successfully!")
  }

  const predefinedBenefits = [
    "Flexible working hours",
    "Mentorship program",
    "Learning and development opportunities",
    "Networking events",
    "Performance-based incentives",
    "Health insurance",
    "Free meals",
    "Transportation allowance",
    "Work from home options",
    "Certificate of completion",
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link
                href="/industry/dashboard"
                className="flex items-center text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">Post Internship</span>
              </div>
            </div>
            <Button form="internship-form" type="submit">
              <Save className="w-4 h-4 mr-2" />
              Post Internship
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Post New Internship</h1>
            <p className="text-muted-foreground">Create a new internship opportunity and find the best candidates</p>
          </div>

          <form id="internship-form" onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="w-5 h-5 mr-2" />
                  Basic Information
                </CardTitle>
                <CardDescription>Provide the essential details about the internship</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Internship Title *</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Frontend Developer Intern"
                      value={internshipData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department">Department *</Label>
                    <Select
                      value={internshipData.department}
                      onValueChange={(value) => handleInputChange("department", value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="sales">Sales</SelectItem>
                        <SelectItem value="hr">Human Resources</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="operations">Operations</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="data-science">Data Science</SelectItem>
                        <SelectItem value="product">Product Management</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      placeholder="e.g., Mumbai, Maharashtra"
                      value={internshipData.location}
                      onChange={(e) => handleInputChange("location", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="workMode">Work Mode *</Label>
                    <Select
                      value={internshipData.workMode}
                      onValueChange={(value) => handleInputChange("workMode", value)}
                      required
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

                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration *</Label>
                    <Select
                      value={internshipData.duration}
                      onValueChange={(value) => handleInputChange("duration", value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1 month">1 month</SelectItem>
                        <SelectItem value="2 months">2 months</SelectItem>
                        <SelectItem value="3 months">3 months</SelectItem>
                        <SelectItem value="4 months">4 months</SelectItem>
                        <SelectItem value="5 months">5 months</SelectItem>
                        <SelectItem value="6 months">6 months</SelectItem>
                        <SelectItem value="12 months">12 months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="capacity">Number of Positions *</Label>
                    <Input
                      id="capacity"
                      type="number"
                      min="1"
                      placeholder="e.g., 5"
                      value={internshipData.capacity}
                      onChange={(e) => handleInputChange("capacity", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide a detailed description of the internship..."
                    value={internshipData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="responsibilities">Key Responsibilities *</Label>
                  <Textarea
                    id="responsibilities"
                    placeholder="List the main responsibilities and tasks..."
                    value={internshipData.responsibilities}
                    onChange={(e) => handleInputChange("responsibilities", e.target.value)}
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requirements">Requirements *</Label>
                  <Textarea
                    id="requirements"
                    placeholder="Specify the qualifications and requirements..."
                    value={internshipData.requirements}
                    onChange={(e) => handleInputChange("requirements", e.target.value)}
                    rows={4}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Skills and Qualifications */}
            <Card>
              <CardHeader>
                <CardTitle>Skills & Qualifications</CardTitle>
                <CardDescription>Specify the required skills and educational qualifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-base font-medium">Required Skills *</Label>
                  <p className="text-sm text-muted-foreground mb-4">Add skills that candidates should possess</p>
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
                      onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                    />
                    <Button onClick={addSkill} variant="outline" type="button">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="educationLevel">Education Level *</Label>
                    <Select
                      value={internshipData.educationLevel}
                      onValueChange={(value) => handleInputChange("educationLevel", value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select education level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="undergraduate">Undergraduate</SelectItem>
                        <SelectItem value="postgraduate">Postgraduate</SelectItem>
                        <SelectItem value="diploma">Diploma</SelectItem>
                        <SelectItem value="any">Any</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experienceLevel">Experience Level</Label>
                    <Select
                      value={internshipData.experienceLevel}
                      onValueChange={(value) => handleInputChange("experienceLevel", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fresher">Fresher</SelectItem>
                        <SelectItem value="0-1-years">0-1 years</SelectItem>
                        <SelectItem value="1-2-years">1-2 years</SelectItem>
                        <SelectItem value="any">Any</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="minimumCGPA">Minimum CGPA</Label>
                    <Input
                      id="minimumCGPA"
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      placeholder="e.g., 7.0"
                      value={internshipData.minimumCGPA}
                      onChange={(e) => handleInputChange("minimumCGPA", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ageLimit">Age Limit</Label>
                    <Input
                      id="ageLimit"
                      placeholder="e.g., 25 years"
                      value={internshipData.ageLimit}
                      onChange={(e) => handleInputChange("ageLimit", e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dates and Compensation */}
            <Card>
              <CardHeader>
                <CardTitle>Timeline & Compensation</CardTitle>
                <CardDescription>Set important dates and stipend information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date *</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={internshipData.startDate}
                      onChange={(e) => handleInputChange("startDate", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={internshipData.endDate}
                      onChange={(e) => handleInputChange("endDate", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="applicationDeadline">Application Deadline *</Label>
                    <Input
                      id="applicationDeadline"
                      type="date"
                      value={internshipData.applicationDeadline}
                      onChange={(e) => handleInputChange("applicationDeadline", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="stipend">Stipend Amount *</Label>
                    <Input
                      id="stipend"
                      type="number"
                      placeholder="e.g., 25000"
                      value={internshipData.stipend}
                      onChange={(e) => handleInputChange("stipend", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Select
                      value={internshipData.currency}
                      onValueChange={(value) => handleInputChange("currency", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INR">INR (₹)</SelectItem>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stipendType">Stipend Type</Label>
                    <Select
                      value={internshipData.stipendType}
                      onValueChange={(value) => handleInputChange("stipendType", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="total">Total Amount</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Benefits and Additional Information */}
            <Card>
              <CardHeader>
                <CardTitle>Benefits & Additional Information</CardTitle>
                <CardDescription>Highlight the benefits and perks of this internship</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-base font-medium">Additional Benefits</Label>
                  <p className="text-sm text-muted-foreground mb-4">Select applicable benefits</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    {predefinedBenefits.map((benefit) => (
                      <div key={benefit} className="flex items-center space-x-2">
                        <Checkbox
                          id={benefit}
                          checked={benefits.includes(benefit)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setBenefits([...benefits, benefit])
                            } else {
                              setBenefits(benefits.filter((b) => b !== benefit))
                            }
                          }}
                        />
                        <Label htmlFor={benefit} className="text-sm">
                          {benefit}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="accommodationProvided"
                        checked={internshipData.accommodationProvided}
                        onCheckedChange={(checked) => handleInputChange("accommodationProvided", checked as boolean)}
                      />
                      <Label htmlFor="accommodationProvided">Accommodation Provided</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="transportationProvided"
                        checked={internshipData.transportationProvided}
                        onCheckedChange={(checked) => handleInputChange("transportationProvided", checked as boolean)}
                      />
                      <Label htmlFor="transportationProvided">Transportation Provided</Label>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="certificateProvided"
                        checked={internshipData.certificateProvided}
                        onCheckedChange={(checked) => handleInputChange("certificateProvided", checked as boolean)}
                      />
                      <Label htmlFor="certificateProvided">Certificate of Completion</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="fullTimeOpportunity"
                        checked={internshipData.fullTimeOpportunity}
                        onCheckedChange={(checked) => handleInputChange("fullTimeOpportunity", checked as boolean)}
                      />
                      <Label htmlFor="fullTimeOpportunity">Full-time Job Opportunity</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <Link href="/industry/dashboard">
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </Link>
              <Button type="submit">
                <Save className="w-4 h-4 mr-2" />
                Post Internship
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
