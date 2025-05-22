import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  FileText,
  Filter,
  PlusCircle,
  RefreshCw,
  Search,
  Settings,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenu,
} from "@/components/ui/dropdown-menu";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

const departmentStats = [
  { name: "Technology", count: 12, completionRate: 75 },
  { name: "Marketing", count: 5, completionRate: 60 },
  { name: "Sales", count: 8, completionRate: 90 },
  { name: "Human Resources", count: 3, completionRate: 100 },
  { name: "Finance", count: 4, completionRate: 50 },
];

export const onboardingData = [
  {
    id: 1,
    name: "Ana Martínez",
    position: "Frontend Developer",
    department: "Technology",
    startDate: "2023-05-15",
    status: "In Progress",
    progress: 65,
    stage: "Training",
    pendingTasks: 3,
    avatar: "https://picsum.photos/200?random=1",
    priority: "High",
  },
  {
    id: 2,
    name: "Carlos López",
    position: "Marketing Analyst",
    department: "Marketing",
    startDate: "2023-05-20",
    status: "In Progress",
    progress: 40,
    stage: "Documentation",
    pendingTasks: 5,
    avatar: "https://picsum.photos/200?random=2",
    priority: "Medium",
  },
  {
    id: 3,
    name: "Elena Rodríguez",
    position: "UX/UI Designer",
    department: "Design",
    startDate: "2023-05-10",
    status: "Completed",
    progress: 100,
    stage: "Completed",
    pendingTasks: 0,
    avatar: "https://picsum.photos/200?random=3",
    priority: "Low",
  },
  {
    id: 4,
    name: "Miguel Sánchez",
    position: "Sales Manager",
    department: "Sales",
    startDate: "2023-05-25",
    status: "Pending",
    progress: 10,
    stage: "Pre-Onboarding",
    pendingTasks: 8,
    avatar: "https://picsum.photos/200?random=4",
    priority: "High",
  },
  {
    id: 5,
    name: "Laura Gómez",
    position: "HR Specialist",
    department: "Human Resources",
    startDate: "2023-05-18",
    status: "In Progress",
    progress: 75,
    stage: "Integration",
    pendingTasks: 2,
    avatar: "https://picsum.photos/200?random=5",
    priority: "Medium",
  },
  {
    id: 6,
    name: "Javier Fernández",
    position: "Financial Analyst",
    department: "Finance",
    startDate: "2023-05-22",
    status: "In Progress",
    progress: 30,
    stage: "Documentation",
    pendingTasks: 6,
    avatar: "https://picsum.photos/200?random=6",
    priority: "Medium",
  },
];

function AdminOnboarding() {
  return (
    <>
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
          <Link href="/onboarding/new">
            <Button className="text-md">
              <PlusCircle strokeWidth={2.5} className="mr-1 h-4 w-4" />
              New Process
            </Button>
          </Link>
        </div>
      </article>
      <Tabs defaultValue="all" className="space-y-4 mt-7">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="inProgress">In Progress</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search employee..."
                className="w-full sm:w-[200px] pl-8"
              />
            </div>

            <Select>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="startDate">Start Date</SelectItem>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="progress">Progress</SelectItem>
                <SelectItem value="priority">Priority</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4">
            {onboardingData.map((employee) => (
              <EmployeeOnboardingCard key={employee.id} employee={employee} />
            ))}
            {onboardingData.length === 0 && (
              <div className="flex h-[200px] w-full items-center justify-center rounded-md border border-dashed">
                <div className="flex flex-col items-center gap-1 text-center">
                  <FileText className="h-10 w-10 text-muted-foreground" />
                  <h3 className="text-lg font-medium">No results found</h3>
                  <p className="text-sm text-muted-foreground">
                    Try adjusting your filters or search for another term
                  </p>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="inProgress" className="space-y-4">
          <div className="grid gap-4">
            {onboardingData.filter(
              (employee) => employee.status === "In Progress"
            ).length === 0 && (
              <div className="flex h-[200px] w-full items-center justify-center rounded-md border border-dashed">
                <div className="flex flex-col items-center gap-1 text-center">
                  <FileText className="h-10 w-10 text-muted-foreground" />
                  <h3 className="text-lg font-medium">No ongoing processes</h3>
                  <p className="text-sm text-muted-foreground">
                    All ongoing processes are complete or pending
                  </p>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <div className="grid gap-4">
            {onboardingData.filter(
              (employee) => employee.status === "Pendiente"
            ).length === 0 && (
              <div className="flex h-[200px] w-full items-center justify-center rounded-md border border-dashed">
                <div className="flex flex-col items-center gap-1 text-center">
                  <FileText className="h-10 w-10 text-muted-foreground" />
                  <h3 className="text-lg font-medium">No pending processes</h3>
                  <p className="text-sm text-muted-foreground">
                    All pending processes are in progress or completed
                  </p>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid gap-4">
            {onboardingData.filter(
              (employee) => employee.status === "Completado"
            ).length === 0 && (
              <div className="flex h-[200px] w-full items-center justify-center rounded-md border border-dashed">
                <div className="flex flex-col items-center gap-1 text-center">
                  <FileText className="h-10 w-10 text-muted-foreground" />
                  <h3 className="text-lg font-medium">
                    No completed processes
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    All completed processes are in progress or pending
                  </p>
                </div>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 pb-5">
        <Card className="md:col-span-2 lg:col-span-3">
          <CardHeader>
            <CardTitle>High Priority Tasks</CardTitle>
            <CardDescription>
              Tasks that require immediate attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-red-100 p-1">
                    <FileText className="h-4 w-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      Verify documentation of Miguel Sánchez
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Expire in 2 days
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="bg-red-50 text-red-600 hover:bg-red-50"
                >
                  High
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-amber-100 p-1">
                    <FileText className="h-4 w-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      Configure access for Ana Martínez
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Expire in 3 days
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="bg-amber-50 text-amber-600 hover:bg-amber-50"
                >
                  Medium
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-red-100 p-1">
                    <FileText className="h-4 w-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      Schedule training for Pablo Ruiz
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Expire in 1 day
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="bg-red-50 text-red-600 hover:bg-red-50"
                >
                  High
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-amber-100 p-1">
                    <FileText className="h-4 w-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      Review contract of Carlos López
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Expire in 4 days
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="bg-amber-50 text-amber-600 hover:bg-amber-50"
                >
                  Medium
                </Badge>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              <Link
                href="/tasks"
                className="flex items-center justify-center w-full"
              >
                View all tasks
              </Link>
            </Button>
          </CardFooter>
        </Card>
        <Card className="md:col-span-2 lg:col-span-4 border-none shadow-none">
          <CardHeader>
            <CardTitle>Department Distribution</CardTitle>
            <CardDescription>
              Distribution and completion rates by department
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departmentStats.map((dept) => (
                <div key={dept.name} className="flex items-center">
                  <div className="w-[150px] font-medium">{dept.name}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Progress value={dept.completionRate} className="h-2" />
                      <span className="text-sm text-muted-foreground w-[40px]">
                        {dept.completionRate}%
                      </span>
                    </div>
                  </div>
                  <div className="w-[50px] text-right text-sm text-muted-foreground">
                    {dept.count}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
      </div>
    </>
  );
}

export default AdminOnboarding;
 export function EmployeeOnboardingCard({ employee }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "In Progress":
        return "bg-blue-50 text-blue-600 hover:bg-blue-50";
      case "Completed":
        return "bg-green-50 text-green-600 hover:bg-green-50";
      case "Pending":
        return "bg-amber-50 text-amber-600 hover:bg-amber-50";
      default:
        return "";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Alta":
        return "bg-red-50 text-red-600 hover:bg-red-50";
      case "Media":
        return "bg-amber-50 text-amber-600 hover:bg-amber-50";
      case "Baja":
        return "bg-green-50 text-green-600 hover:bg-green-50";
      default:
        return "";
    }
  };

  return (
    <Card>
      <CardContent className="p-">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
              <img
                src={employee.avatar || "/placeholder.svg"}
                alt={employee.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <Link
                href={`employee/${employee.id}`}
                className="font-medium hover:underline"
              >
                {employee.name}
              </Link>
              <div className="flex flex-wrap gap-2 mt-1">
                <p className="text-sm text-muted-foreground">
                  {employee.position}
                </p>
                <span className="text-muted-foreground">•</span>
                <p className="text-sm text-muted-foreground">
                  {employee.department}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 md:justify-end">
            <Badge
              variant="outline"
              className={getStatusColor(employee.status)}
            >
              {employee.status}
            </Badge>
            <Badge
              variant="outline"
              className={getPriorityColor(employee.priority)}
            >
              {employee.priority}
            </Badge>
            <Badge variant="outline">
              {new Date(employee.startDate).toLocaleDateString("es-ES", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </Badge>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex justify-between items-center">
            <div className="text-sm">
              <span className="font-medium">Stage:</span> {employee.stage}
            </div>
            <div className="text-sm">
              <span className="font-medium">Pending Tasks:</span>{" "}
              {employee.pendingTasks}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{employee.progress}%</span>
            </div>
            <Progress value={employee.progress} className="h-2" />
          </div>
        </div>

        <div className="mt-4 flex justify-between">
          <Button variant="outline" size="sm" asChild>
            <Link href={`employee/${employee.id}`}>View Details</Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Actions
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Update Status</DropdownMenuItem>
              <DropdownMenuItem>Add Note</DropdownMenuItem>
              <DropdownMenuItem>Send Reminder</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Edit Process</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}
