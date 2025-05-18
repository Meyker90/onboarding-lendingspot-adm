"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  ChevronDown,
  Clock,
  Filter,
  PlusCircle,
  Search,
  User,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

// Mock data for tasks
const tasksData = [
  {
    id: 1,
    title: "Verify Miguel Sánchez's Documentation",
    employee: "Miguel Sánchez",
    employeeId: 4,
    dueDate: "2023-05-20",
    status: "Pending",
    priority: "High",
    assignee: "María López",
    category: "Documentation",
    description:
      "Check that all legal documents are properly signed and filed.",
  },
  {
    id: 2,
    title: "Set Up Access for Ana Martínez",
    employee: "Ana Martínez",
    employeeId: 1,
    dueDate: "2023-05-21",
    status: "Pending",
    priority: "Medium",
    assignee: "Juan Pérez",
    category: "IT",
    description:
      "Configure access to internal systems, corporate email, and work platforms.",
  },
  {
    id: 3,
    title: "Schedule Training for Pablo Ruiz",
    employee: "Pablo Ruiz",
    employeeId: 8,
    dueDate: "2023-05-19",
    status: "Pending",
    priority: "High",
    assignee: "Carlos Rodríguez",
    category: "Training",
    description:
      "Coordinate training sessions on company policies and internal procedures.",
  },
  {
    id: 4,
    title: "Review Carlos López's Contract",
    employee: "Carlos López",
    employeeId: 2,
    dueDate: "2023-05-22",
    status: "Pending",
    priority: "Medium",
    assignee: "María López",
    category: "Documentation",
    description:
      "Ensure all clauses in the contract are correctly written and signed.",
  },
  {
    id: 5,
    title: "Prepare Equipment for Laura Gómez",
    employee: "Laura Gómez",
    employeeId: 5,
    dueDate: "2023-05-20",
    status: "Completed",
    priority: "Medium",
    assignee: "Juan Pérez",
    category: "IT",
    description:
      "Prepare and configure the laptop, monitor, and peripherals for the new employee.",
  },
  {
    id: 6,
    title: "Schedule Welcome Meeting for Javier Fernández",
    employee: "Javier Fernández",
    employeeId: 6,
    dueDate: "2023-05-23",
    status: "Pending",
    priority: "Low",
    assignee: "Carlos Rodríguez",
    category: "Integration",
    description:
      "Organize a welcome meeting with the team and presentation about the company.",
  },
  {
    id: 7,
    title: "Set Up Training Plan for Sofía Torres",
    employee: "Sofía Torres",
    employeeId: 7,
    dueDate: "2023-05-19",
    status: "In Progress",
    priority: "Medium",
    assignee: "María López",
    category: "Training",
    description:
      "Design a customized training plan based on the role and specific needs.",
  },
  {
    id: 8,
    title: "Verify Bank Information for Elena Rodríguez",
    employee: "Elena Rodríguez",
    employeeId: 3,
    dueDate: "2023-05-18",
    status: "Completed",
    priority: "High",
    assignee: "Juan Pérez",
    category: "Documentation",
    description: "Verify that payroll bank details are correctly registered.",
  },
  {
    id: 9,
    title: "Assign Mentor to Ana Martínez",
    employee: "Ana Martínez",
    employeeId: 1,
    dueDate: "2023-05-22",
    status: "Pending",
    priority: "Medium",
    assignee: "Carlos Rodríguez",
    category: "Integration",
    description:
      "Select and assign a mentor within the team to help with onboarding.",
  },
  {
    id: 10,
    title: "Schedule Initial Evaluation for Miguel Sánchez",
    employee: "Miguel Sánchez",
    employeeId: 4,
    dueDate: "2023-05-25",
    status: "Pending",
    priority: "Low",
    assignee: "María López",
    category: "Follow-up",
    description:
      "Schedule an initial evaluation meeting to set goals and expectations.",
  },
];

export default function TasksPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");
  const [selectedTasks, setSelectedTasks] = useState([]);

  // Filter the data
  const filteredTasks = tasksData.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.employee.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;
    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;
    const matchesCategory =
      categoryFilter === "all" || task.category === categoryFilter;
    const matchesAssignee =
      assigneeFilter === "all" || task.assignee === assigneeFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesCategory &&
      matchesAssignee
    );
  });

  const pendingTasks = filteredTasks.filter(
    (task) => task.status === "Pending"
  );
  const inProgressTasks = filteredTasks.filter(
    (task) => task.status === "In Progress"
  );
  const completedTasks = filteredTasks.filter(
    (task) => task.status === "Completed"
  );

  const toggleTaskSelection = (taskId) => {
    if (selectedTasks.includes(taskId)) {
      setSelectedTasks(selectedTasks.filter((id) => id !== taskId));
    } else {
      setSelectedTasks([...selectedTasks, taskId]);
    }
  };

  const isAllSelected =
    filteredTasks.length > 0 && selectedTasks.length === filteredTasks.length;

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedTasks([]);
    } else {
      setSelectedTasks(filteredTasks.map((task) => task.id));
    }
  };

  return (
    <>
      <article className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Task Management</h1>
          <p className="text-muted-foreground">Manage and track user tasks</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="">
            <Button className="text-md">
              <PlusCircle strokeWidth={2.5} className="mr-1 h-4 w-4" />
              New Task
            </Button>
          </Link>
        </div>
      </article>
      <section className="flex flex-col gap-4 mt-7">
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative w-full sm:w-[300px]">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search tasks or employes..."
              className="w-full pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  State
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setStatusFilter("all")}>
                  All
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("Pendiente")}>
                  Pending
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setStatusFilter("En Progreso")}
                >
                  In Progress
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("Completada")}>
                  Completed
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Priority
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setPriorityFilter("all")}>
                  All
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPriorityFilter("Alta")}>
                  High
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPriorityFilter("Media")}>
                  Medium
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPriorityFilter("Baja")}>
                  Low
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Category
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setCategoryFilter("all")}>
                  All
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setCategoryFilter("Documentación")}
                >
                  Documentation
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCategoryFilter("TI")}>
                  TI
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setCategoryFilter("Formación")}
                >
                  Training
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setCategoryFilter("Integración")}
                >
                  Integration
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setCategoryFilter("Seguimiento")}
                >
                  Follow-up
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Asignado a" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="María López">María López</SelectItem>
                <SelectItem value="Juan Pérez">Juan Pérez</SelectItem>
                <SelectItem value="Carlos Rodríguez">
                  Carlos Rodríguez
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {selectedTasks.length > 0 && (
          <div className="flex items-center justify-between bg-muted/50 p-2 rounded-md">
            <div className="text-sm">
              {selectedTasks.length}{" "}
              {selectedTasks.length === 1 ? "selected task" : "selected tasks"}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Assign
              </Button>
              <Button variant="outline" size="sm">
                Change State
              </Button>
              <Button variant="destructive" size="sm">
                Delete
              </Button>
            </div>
          </div>
        )}

        <Tabs defaultValue="pending" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending">
              Pending({pendingTasks.length})
            </TabsTrigger>
            <TabsTrigger value="inProgress">
              In Progress({inProgressTasks.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed({completedTasks.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            <TaskList
              tasks={pendingTasks}
              selectedTasks={selectedTasks}
              toggleTaskSelection={toggleTaskSelection}
              isAllSelected={isAllSelected && pendingTasks.length > 0}
              toggleSelectAll={toggleSelectAll}
            />
          </TabsContent>

          <TabsContent value="inProgress" className="space-y-4">
            <TaskList
              tasks={inProgressTasks}
              selectedTasks={selectedTasks}
              toggleTaskSelection={toggleTaskSelection}
              isAllSelected={isAllSelected && inProgressTasks.length > 0}
              toggleSelectAll={toggleSelectAll}
            />
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <TaskList
              tasks={completedTasks}
              selectedTasks={selectedTasks}
              toggleTaskSelection={toggleTaskSelection}
              isAllSelected={isAllSelected && completedTasks.length > 0}
              toggleSelectAll={toggleSelectAll}
            />
          </TabsContent>

          <TabsContent value="all" className="space-y-4">
            <TaskList
              tasks={filteredTasks}
              selectedTasks={selectedTasks}
              toggleTaskSelection={toggleTaskSelection}
              isAllSelected={isAllSelected}
              toggleSelectAll={toggleSelectAll}
            />
          </TabsContent>
        </Tabs>
      </section>
    </>
  );
}

function TaskList({
  tasks,
  selectedTasks,
  toggleTaskSelection,
  isAllSelected,
  toggleSelectAll,
}) {
  if (tasks.length === 0) {
    return (
      <div className="flex h-[200px] w-full items-center justify-center rounded-md border border-dashed">
        <div className="flex flex-col items-center gap-1 text-center">
          <Clock className="h-10 w-10 text-muted-foreground" />
          <h3 className="text-lg font-medium">No hay tareas</h3>
          <p className="text-sm text-muted-foreground">
            No se encontraron tareas con los filtros actuales
          </p>
        </div>
      </div>
    );
  }

  return (
    <CardContent className="py-2">
      <div className="space-y-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`flex items-start justify-between rounded-lg border p-3 ${
              selectedTasks.includes(task.id) ? "bg-muted/50" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <Checkbox
                checked={selectedTasks.includes(task.id)}
                onCheckedChange={() => toggleTaskSelection(task.id)}
                aria-label={`Seleccionar tarea ${task.title}`}
                className="mt-1"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{task.title}</h4>
                  <Badge variant="outline" className="text-xs">
                    {task.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {task.description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <Link
                      href={`/admin/employees/${task.employeeId}`}
                      className="hover:underline"
                    >
                      {task.employee}
                    </Link>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>
                      Expire:{" "}
                      {new Date(task.dueDate).toLocaleDateString("es-ES")}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span>Assigned to: {task.assignee}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={
                  task.priority === "Alta"
                    ? "bg-red-50 text-red-600"
                    : task.priority === "Media"
                    ? "bg-amber-50 text-amber-600"
                    : "bg-green-50 text-green-600"
                }
              >
                {task.priority}
              </Badge>
              <Badge
                variant="outline"
                className={
                  task.status === "Completada"
                    ? "bg-green-50 text-green-600"
                    : task.status === "En Progreso"
                    ? "bg-blue-50 text-blue-600"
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
  );
}
