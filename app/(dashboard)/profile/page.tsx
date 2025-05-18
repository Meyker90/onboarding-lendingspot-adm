"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Camera,
  CheckCircle,
  Edit,
  Key,
  Lock,
  Save,
  Shield,
  User,
  UserCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [appNotifications, setAppNotifications] = useState(true);

  // Mock user data
  const userData = {
    name: "Jhon Doe",
    email: "jhondoe@example.com",
    phone: "+34 612 345 678",
    position: "Sales Manager",
    department: "Technology",
    startDate: "2023-05-15",
    manager: "Carlos Rodríguez",
    avatar: "/placeholder.svg?height=128&width=128",
    onboardingProgress: 65,
    bio: "Salesman, I love to talk about the latest technology trends and innovations. I am always looking for new ways to improve my skills and knowledge.",
    skills: [
      "Colaboration",
      "Leadership",
      "Communication",
      "Problem Solving",
      "Teamwork",
      "Time Management",
    ],
    languages: [
      { name: "Spanish", level: "Basic" },
      { name: "English", level: "Native" },
      { name: "French", level: "Basic" },
    ],
    education: "Sales Manager, University of California, Berkeley",
    address: "New York, NY",
    emergencyContact: "María Pérez (Sister) - (+1) 623 456 789",
  };

  const handleSaveProfile = () => {
    // En una aplicación real, aquí se guardarían los cambios en la base de datos
    setIsEditing(false);
    // Mostrar algún tipo de notificación de éxito
  };

  return (
    <div className="flex-1 space-y-4">
      <article className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Onboarding Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage and supervise all onboarding processes for new employees
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <Button
                className="text-md"
                variant="outline"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
              <Button className="text-md" onClick={handleSaveProfile}>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </div>
          ) : (
            <Button className="text-md" onClick={() => setIsEditing(true)}>
              <Edit strokeWidth={2.5} className="mr-1 h-4 w-4" />
              Edit Profile
            </Button>
          )}
        </div>
      </article>

      <div className="grid gap-4 md:grid-cols-7">
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-col items-center text-center">
            <div className="relative mb-2">
              <Avatar className="h-32 w-32">
                <AvatarImage
                  src={userData.avatar || "/placeholder.svg"}
                  alt={userData.name}
                />
                <AvatarFallback>
                  <UserCircle className="h-20 w-20" />
                </AvatarFallback>
              </Avatar>
              {isEditing && (
                <Button
                  size="icon"
                  variant="outline"
                  className="absolute bottom-0 right-0 rounded-full bg-background h-8 w-8"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              )}
            </div>
            <CardTitle>{userData.name}</CardTitle>
            <CardDescription>{userData.position}</CardDescription>
            <div className="flex flex-wrap gap-2 justify-center mt-2">
              <Badge
                variant="outline"
                className="bg-blue-50 text-blue-600 hover:bg-blue-50"
              >
                {userData.department}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Onboarding Progress
                </span>
                <span className="font-medium">
                  {userData.onboardingProgress}%
                </span>
              </div>
              <Progress value={userData.onboardingProgress} className="h-2" />
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-medium">Contact Information</h3>
              <div className="grid grid-cols-[20px_1fr] gap-x-2 gap-y-1 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{userData.email}</span>
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{userData.phone}</span>
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-medium">Professional Information</h3>
              <div className="grid grid-cols-[20px_1fr] gap-x-2 gap-y-1 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>Manager: {userData.manager}</span>
                <User className="h-4 w-4 text-muted-foreground" />
                <span>
                  Start date:{" "}
                  {new Date(userData.startDate).toLocaleDateString("es-ES", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

            <Separator />

            <div className="space-y-1">
              <h3 className="text-sm font-medium">Quick Actions</h3>
              <div className="grid gap-2">
                <Button variant="outline" size="sm" className="justify-start">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Continue Onboarding
                </Button>
                <Button variant="outline" size="sm" className="justify-start">
                  <Lock className="mr-2 h-4 w-4" />
                  Change Password
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4 md:col-span-5">
          <Tabs defaultValue="personal" className="space-y-4">
            <TabsList>
              <TabsTrigger value="personal">Personal Information</TabsTrigger>
              <TabsTrigger value="professional">
                Professional Information
              </TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>
                    Your personal data and contact information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="full-name">Full Name</Label>
                      <Input
                        id="full-name"
                        defaultValue={userData.name}
                        disabled={!isEditing}
                        className={!isEditing ? "opacity-70" : ""}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        defaultValue={userData.email}
                        disabled={!isEditing}
                        className={!isEditing ? "opacity-70" : ""}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        defaultValue={userData.phone}
                        disabled={!isEditing}
                        className={!isEditing ? "opacity-70" : ""}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        defaultValue={userData.address}
                        disabled={!isEditing}
                        className={!isEditing ? "opacity-70" : ""}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergency-contact">Emergency Contact</Label>
                    <Input
                      id="emergency-contact"
                      defaultValue={userData.emergencyContact}
                      disabled={!isEditing}
                      className={!isEditing ? "opacity-70" : ""}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Biography</Label>
                    <Textarea
                      id="bio"
                      defaultValue={userData.bio}
                      disabled={!isEditing}
                      className={`min-h-[100px] ${
                        !isEditing ? "opacity-70" : ""
                      }`}
                    />
                  </div>
                </CardContent>
                {isEditing && (
                  <CardFooter>
                    <Button onClick={handleSaveProfile} className="ml-auto">
                      Save Personal Information
                    </Button>
                  </CardFooter>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="professional" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Professional Information</CardTitle>
                  <CardDescription>
                    Your experience, skills, and education
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="position">Position</Label>
                      <Input
                        id="position"
                        defaultValue={userData.position}
                        disabled={!isEditing}
                        className={!isEditing ? "opacity-70" : ""}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Select
                        disabled={!isEditing}
                        defaultValue={userData.department}
                      >
                        <SelectTrigger
                          id="department"
                          className={!isEditing ? "opacity-70" : ""}
                        >
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Technology">Technology</SelectItem>
                          <SelectItem value="Marketing">Marketing</SelectItem>
                          <SelectItem value="Ventas">Sales</SelectItem>
                          <SelectItem value="Recursos Humanos">
                            Human Resources
                          </SelectItem>
                          <SelectItem value="Finanzas">Finance</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="education">Educación</Label>
                    <Input
                      id="education"
                      defaultValue={userData.education}
                      disabled={!isEditing}
                      className={!isEditing ? "opacity-70" : ""}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="skills">Skills</Label>
                    <div className="flex flex-wrap gap-2">
                      {userData.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                          {isEditing && (
                            <button className="ml-1 text-muted-foreground hover:text-foreground">
                              ×
                            </button>
                          )}
                        </Badge>
                      ))}
                      {isEditing && (
                        <Button variant="outline" size="sm" className="h-6">
                          + Add
                        </Button>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Languages</Label>
                    <div className="space-y-2">
                      {userData.languages.map((language, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center"
                        >
                          <span>{language.name}</span>
                          <Badge variant="outline">{language.level}</Badge>
                        </div>
                      ))}
                      {isEditing && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full mt-2"
                        >
                          + Add Language
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
                {isEditing && (
                  <CardFooter>
                    <Button onClick={handleSaveProfile} className="ml-auto">
                      Save Professional Information
                    </Button>
                  </CardFooter>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="preferences" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Preferences</CardTitle>
                  <CardDescription>
                    Personalize your experience on the platform
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Notifications</Label>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label className="text-base">
                            Notifications by Email
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Receive updates and reminders by email
                          </p>
                        </div>
                        <Switch
                          checked={emailNotifications}
                          onCheckedChange={setEmailNotifications}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label className="text-base">
                            Notifications in the App
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Receive notifications within the platform
                          </p>
                        </div>
                        <Switch
                          checked={appNotifications}
                          onCheckedChange={setAppNotifications}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="language-preference">
                      Language of the Platform
                    </Label>
                    <Select disabled={!isEditing} defaultValue="es">
                      <SelectTrigger
                        id="language-preference"
                        className={!isEditing ? "opacity-70" : ""}
                      >
                        <SelectValue placeholder="Seleccionar idioma" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="fr">Français</SelectItem>
                        <SelectItem value="de">Deutsch</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="theme-preference">Theme</Label>
                    <Select disabled={!isEditing} defaultValue="light">
                      <SelectTrigger
                        id="theme-preference"
                        className={!isEditing ? "opacity-70" : ""}
                      >
                        <SelectValue placeholder="Seleccionar tema" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="accessibility">Accessibility</Label>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label className="text-base">High Contrast</Label>
                          <p className="text-sm text-muted-foreground">
                            Increase contrast of elements
                          </p>
                        </div>
                        <Switch disabled={!isEditing} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label className="text-base">Reduce Animations</Label>
                          <p className="text-sm text-muted-foreground">
                            Minimize animation effects
                          </p>
                        </div>
                        <Switch disabled={!isEditing} />
                      </div>
                    </div>
                  </div>
                </CardContent>
                {isEditing && (
                  <CardFooter>
                    <Button onClick={handleSaveProfile} className="ml-auto">
                      Save Preferences
                    </Button>
                  </CardFooter>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Security</CardTitle>
                  <CardDescription>
                    Manage your account security
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Change Password</Label>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="current-password">
                          Current Password
                        </Label>
                        <Input
                          id="current-password"
                          type="password"
                          disabled={!isEditing}
                          className={!isEditing ? "opacity-70" : ""}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input
                          id="new-password"
                          type="password"
                          disabled={!isEditing}
                          className={!isEditing ? "opacity-70" : ""}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password">
                          Confirm New Password
                        </Label>
                        <Input
                          id="confirm-password"
                          type="password"
                          disabled={!isEditing}
                          className={!isEditing ? "opacity-70" : ""}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Two-Factor Authentication</Label>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">
                            Two-Factor Authentication
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Add an additional layer of security to your account
                        </p>
                      </div>
                      <Button variant="outline" disabled={!isEditing}>
                        Configure
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Active Sessions</Label>
                    <div className="rounded-lg border">
                      <div className="flex items-center justify-between p-4">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <Key className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">This Device</span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Windows 10 • Chrome • Madrid, Spain • Active now
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className="bg-green-50 text-green-600"
                        >
                          Active
                        </Badge>
                      </div>
                      <Separator />
                      <div className="flex items-center justify-between p-4">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <Key className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">iPhone 13</span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            iOS 16 • Safari • Madrid, España • 2 days ago
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={!isEditing}
                        >
                          Close Session
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
                {isEditing && (
                  <CardFooter>
                    <Button onClick={handleSaveProfile} className="ml-auto">
                      Save Security Settings
                    </Button>
                  </CardFooter>
                )}
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
