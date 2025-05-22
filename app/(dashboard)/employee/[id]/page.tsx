// @ts-ignore

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle,
  ChevronDown,
  Clock,
  Edit,
  FileText,
  MessageSquare,
  PaperclipIcon,
  Plus,
  User,
  Users,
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
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock data for the employee
const employeeData = {
  id: 1,
  name: "Ana Martínez",
  position: "Frontend Developer",
  department: "Technology",
  startDate: "2023-05-15",
  status: "In Progress",
  progress: 65,
  stage: "Training",
  pendingTasks: 3,
  avatar: "https://xsgames.co/randomusers/avatar.php?g=female",
  email: "ana.martinez@example.com",
  phone: "+34 612 345 678",
  manager: "Carlos Rodríguez",
  priority: "High",
  notes: [
    {
      id: 1,
      author: "María López",
      date: "2023-05-16",
      content:
        "Ana has completed all initial documentation. Very organized and proactive.",
    },
    {
      id: 2,
      author: "Juan Pérez",
      date: "2023-05-18",
      content:
        "All system access has been configured. Pending department-specific training.",
    },
  ],
  timeline: [
    {
      id: 1,
      date: "2023-05-15",
      title: "Onboarding process started",
      description: "Welcome and team introduction",
    },
    {
      id: 2,
      date: "2023-05-16",
      title: "Documentation completed",
      description: "All legal documents processed",
    },
    {
      id: 3,
      date: "2023-05-17",
      title: "Equipment setup",
      description: "Laptop delivered and access configured",
    },
    {
      id: 4,
      date: "2023-05-18",
      title: "General training",
      description: "Completed company policies training",
    },
  ],
  tasks: [
    {
      id: 1,
      title: "Complete technical training",
      status: "Pending",
      dueDate: "2023-05-22",
      assignee: "Carlos Rodríguez",
      priority: "High",
    },
    {
      id: 2,
      title: "Meeting with project team",
      status: "Pending",
      dueDate: "2023-05-20",
      assignee: "María López",
      priority: "Medium",
    },
    {
      id: 3,
      title: "Set up development environment",
      status: "Pending",
      dueDate: "2023-05-19",
      assignee: "Juan Pérez",
      priority: "High",
    },
    {
      id: 4,
      title: "Review quarterly objectives",
      status: "Completed",
      dueDate: "2023-05-17",
      assignee: "Carlos Rodríguez",
      priority: "Medium",
    },
  ],
  documents: [
    {
      id: 1,
      name: "Employment Contract",
      type: "PDF",
      status: "Signed",
      uploadDate: "2023-05-15",
    },
    {
      id: 2,
      name: "ID Card",
      type: "JPG",
      status: "Verified",
      uploadDate: "2023-05-15",
    },
    {
      id: 3,
      name: "University Degree",
      type: "PDF",
      status: "Verified",
      uploadDate: "2023-05-15",
    },
    {
      id: 4,
      name: "Bank Information",
      type: "PDF",
      status: "Pending",
      uploadDate: "2023-05-16",
    },
  ],
  onboardingPhases: [
    {
      id: 1,
      name: "Pre-employment",
      status: "Completed",
      progress: 100,
    },
    {
      id: 2,
      name: "Documentation",
      status: "Completed",
      progress: 100,
    },
    {
      id: 3,
      name: "Training",
      status: "In Progress",
      progress: 60,
    },
    {
      id: 4,
      name: "Integration",
      status: "Pending",
      progress: 0,
    },
    {
      id: 5,
      name: "Follow-up",
      status: "Pending",
      progress: 0,
    },
  ],
};

export default function EmployeeDetailPage({ params }: any) {
  const [newNote, setNewNote] = useState("");
  const [currentStatus, setCurrentStatus] = useState(employeeData.status);
  const [currentStage, setCurrentStage] = useState("Documentation");

  const handleAddNote = () => {
    if (newNote.trim()) {
      // In a real app, this would be an API call to add the note
      alert("Nota añadida: " + newNote);
      setNewNote("");
    }
  };

  const handleStatusChange = (status) => {
    // In a real app, this would be an API call to update the status
    setCurrentStatus(status);
  };

  const handleStageChange = (stage) => {
    // In a real app, this would be an API call to update the stage
    setCurrentStage(stage);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Onboarding Details
          </h1>
          <p className="text-muted-foreground">
            Manage and supervise all onboarding processes for new employees
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <Button variant="outline" className="text-md">
            <Edit className="mr-1 h-4 w-4" />
            Edit
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="text-md">
                <ChevronDown strokeWidth={2.5} className="mr-1 h-4 w-4" />
                Actions
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Send Email</DropdownMenuItem>
              <DropdownMenuItem>Schedule Meeting</DropdownMenuItem>
              <DropdownMenuItem>Generate Report</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Complete Onboarding</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-7 mt-7">
        <Card className="md:col-span-2 border-none shadow-none">
          <CardHeader className="flex flex-row items-start gap-4 space-y-0">
            <div className="h-20 w-20 rounded-md bg-gray-200 flex items-center justify-center overflow-hidden">
              <img
                src={employeeData.avatar || "/placeholder.svg"}
                alt={employeeData.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <CardTitle>{employeeData.name}</CardTitle>
              <CardDescription>{employeeData.position}</CardDescription>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge
                  variant="outline"
                  className="bg-blue-50 text-blue-600 hover:bg-blue-50"
                >
                  {currentStatus}
                </Badge>
                <Badge
                  variant="outline"
                  className="bg-purple-50 text-purple-600 hover:bg-purple-50"
                >
                  {currentStage}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Progress</span>
                <span className="font-medium">{employeeData.progress}%</span>
              </div>
              <Progress value={employeeData.progress} className="h-2" />
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-medium">Contact Information</h3>
              <div className="grid grid-cols-[20px_1fr] gap-x-2 gap-y-1 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{employeeData.email}</span>
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>
                  Start Date:{" "}
                  {new Date(employeeData.startDate).toLocaleDateString("es-ES")}
                </span>
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>Manager: {employeeData.manager}</span>
              </div>
            </div>

            <div className="space-y-2 ">
              <h3 className="text-sm font-medium">Update Status</h3>
              <Select value={currentStatus} onValueChange={handleStatusChange}>
                <SelectTrigger className="border-none shadow-none">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium">Update Stage</h3>
              <Select value={currentStage} onValueChange={handleStageChange}>
                <SelectTrigger className="border-none shadow-none">
                  <SelectValue placeholder="Select Stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pre-onboarding">Pre-onboarding</SelectItem>
                  <SelectItem value="Documentation">Documentation</SelectItem>
                  <SelectItem value="Formación">Training</SelectItem>
                  <SelectItem value="Integración">Integration</SelectItem>
                  <SelectItem value="Seguimiento">Follow-up</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4 md:col-span-5">
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Summary</TabsTrigger>
              <TabsTrigger value="tasks">Tasks</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="notes">Notes</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Onboarding Progress</CardTitle>
                  <CardDescription>
                    Tracking of the onboarding process
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {employeeData.onboardingPhases.map((phase) => (
                      <div key={phase.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {phase.status === "Completed" ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : phase.status === "In Progress" ? (
                              <Clock className="h-5 w-5 text-blue-500" />
                            ) : (
                              <Clock className="h-5 w-5 text-gray-300" />
                            )}
                            <span className="font-medium">{phase.name}</span>
                          </div>
                          <Badge
                            variant="outline"
                            className={
                              phase.status === "Completed"
                                ? "bg-green-50 text-green-600"
                                : phase.status === "En Progreso"
                                ? "bg-blue-50 text-blue-600"
                                : "bg-gray-50 text-gray-600"
                            }
                          >
                            {phase.status}
                          </Badge>
                        </div>
                        <Progress value={phase.progress} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Timeline</CardTitle>
                  <CardDescription>
                    Key events during the onboarding process
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative space-y-4 pl-6 before:absolute before:left-2 before:top-2 before:h-[calc(100%-16px)] before:w-[2px] before:bg-muted">
                    {employeeData.timeline.map((event, index) => (
                      <div key={event.id} className="relative">
                        <div className="absolute -left-6 top-1 h-4 w-4 rounded-full bg-primary"></div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{event.title}</h4>
                            <span className="text-xs text-muted-foreground">
                              {new Date(event.date).toLocaleDateString("es-ES")}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {event.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Event
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="tasks" className="space-y-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle>Assigned Tasks</CardTitle>
                    <CardDescription>
                      Manage tasks during the onboarding process{" "}
                    </CardDescription>
                  </div>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    New Task
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {employeeData.tasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-start justify-between rounded-lg border p-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            {task.status === "Completed" ? (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            ) : (
                              <Clock className="h-4 w-4 text-amber-500" />
                            )}
                            <h4 className="font-medium">{task.title}</h4>
                          </div>
                          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                            <span>
                              Vence:{" "}
                              {new Date(task.dueDate).toLocaleDateString(
                                "en-US"
                              )}
                            </span>
                            <span>•</span>
                            <span>Assigned to: {task.assignee}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={
                              task.priority === "High"
                                ? "bg-red-50 text-red-600"
                                : "bg-amber-50 text-amber-600"
                            }
                          >
                            {task.priority}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={
                              task.status === "Completada"
                                ? "bg-green-50 text-green-600"
                                : "bg-amber-50 text-amber-600"
                            }
                          >
                            {task.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="space-y-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle>Documents</CardTitle>
                    <CardDescription>
                      Required documentation for the process
                    </CardDescription>
                  </div>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Upload Document
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {employeeData.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between rounded-lg border p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="rounded-md bg-muted p-2">
                            <FileText className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="font-medium">{doc.name}</h4>
                            <p className="text-xs text-muted-foreground">
                              {doc.type} • Subido el{" "}
                              {new Date(doc.uploadDate).toLocaleDateString(
                                "en-US"
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={
                              doc.status === "Verified" ||
                              doc.status === "Signed"
                                ? "bg-green-50 text-green-600"
                                : "bg-amber-50 text-amber-600"
                            }
                          >
                            {doc.status}
                          </Badge>
                          <Button variant="ghost" size="icon">
                            <PaperclipIcon className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notes" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Notes and Comments</CardTitle>
                  <CardDescription>
                    Tracking of observations during the process
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {employeeData.notes.map((note) => (
                      <div key={note.id} className="rounded-lg border p-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{note.author}</h4>
                          <span className="text-xs text-muted-foreground">
                            {new Date(note.date).toLocaleDateString("es-ES")}
                          </span>
                        </div>
                        <p className="mt-2 text-sm">{note.content}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-2">
                  <Textarea
                    placeholder="Add a note..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    className="min-h-[80px]"
                  />
                  <div className="flex justify-end w-full">
                    <Button onClick={handleAddNote}>
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Add Note
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
