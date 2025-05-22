"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  type ProcessStage,
  type Task,
  TaskPriority,
  TaskStatus,
} from "@/lib/onboarding-types";
import { PlusCircle, Trash2, Calendar } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";

const taskFormSchema = z.object({
  title: z.string().min(3, {
    message: "El título debe tener al menos 3 caracteres",
  }),
  description: z.string().optional(),
  priority: z.nativeEnum(TaskPriority),
  hasDueDate: z.boolean().default(false),
});

interface TaskFormProps {
  stage: ProcessStage;
  onUpdateStage: (stage: ProcessStage) => void;
}

export function TaskForm({ stage, onUpdateStage }: TaskFormProps) {
  const [tasks, setTasks] = useState<Task[]>(stage.tasks || []);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [dueDate, setDueDate] = useState<Date | undefined>(undefined);

  const form = useForm<z.infer<typeof taskFormSchema>>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: TaskPriority.MEDIUM,
      hasDueDate: false,
    },
  });

  const resetForm = () => {
    form.reset({
      title: "",
      description: "",
      priority: TaskPriority.MEDIUM,
      hasDueDate: false,
    });
    setDueDate(undefined);
    setEditingTaskId(null);
  };

  const editTask = (task: Task) => {
    form.reset({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      hasDueDate: !!task.dueDate,
    });

    setDueDate(task.dueDate || undefined);
    setEditingTaskId(task.id);
  };

  const deleteTask = (taskId: string) => {
    const updatedTasks = tasks.filter((t) => t.id !== taskId);
    setTasks(updatedTasks);

    const updatedStage: ProcessStage = {
      ...stage,
      tasks: updatedTasks,
    };

    onUpdateStage(updatedStage);
  };

  const onSubmit = (values: z.infer<typeof taskFormSchema>) => {
    let updatedTasks: Task[];

    const taskDueDate = values.hasDueDate ? dueDate : null;

    if (editingTaskId) {
      // Actualizar tarea existente
      updatedTasks = tasks.map((t) => {
        if (t.id === editingTaskId) {
          return {
            ...t,
            title: values.title,
            description: values.description || null,
            priority: values.priority,
            dueDate: taskDueDate || null,
          };
        }
        return t;
      });
    } else {
      // Crear nueva tarea
      const newTask: Task = {
        id: `task-${Date.now()}`,
        title: values.title,
        description: values.description || null,
        dueDate: taskDueDate || null,
        priority: values.priority,
        status: TaskStatus.PENDING,
        isProcessTask: true,
        process: null,
        processId: null,
        stage: {} as ProcessStage,
        stageId: stage.id,
        assignees: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        completedAt: null,
      };

      updatedTasks = [...tasks, newTask];
    }

    setTasks(updatedTasks);

    const updatedStage: ProcessStage = {
      ...stage,
      tasks: updatedTasks,
    };

    onUpdateStage(updatedStage);
    resetForm();
  };

  const getPriorityBadge = (priority: TaskPriority) => {
    switch (priority) {
      case TaskPriority.LOW:
        return <Badge variant="outline">Baja</Badge>;
      case TaskPriority.MEDIUM:
        return <Badge>Media</Badge>;
      case TaskPriority.HIGH:
        return <Badge variant="secondary">Alta</Badge>;
      case TaskPriority.CRITICAL:
        return <Badge variant="destructive">Crítica</Badge>;
      default:
        return null;
    }
  };

  const hasDueDate = form.watch("hasDueDate");

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">Tasks</h3>

        <Form {...form}>
          <form className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Title</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ex: Complete personal data form"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the details of the task..."
                      {...field}
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormDescription>
                    Additional instructions for this task
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="priority"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Priority</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Priority" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={TaskPriority.LOW}>Low</SelectItem>
                      <SelectItem value={TaskPriority.MEDIUM}>Medium</SelectItem>
                      <SelectItem value={TaskPriority.HIGH}>High</SelectItem>
                      <SelectItem value={TaskPriority.CRITICAL}>
                        Critical
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Priority level for this task
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="hasDueDate"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Due Date</FormLabel>
                    <FormDescription>
                      Set a due date to complete this task
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />

            {hasDueDate && (
              <div className="flex flex-col space-y-2">
                <FormLabel>Select Due Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="justify-start text-left font-normal"
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {dueDate ? "PPP" : <span>Select Due Date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <CalendarComponent
                      mode="single"
                      selected={dueDate}
                      onSelect={setDueDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            )}

            <div className="flex justify-end gap-2">
              {editingTaskId && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              )}
              <Button type="button" onClick={form.handleSubmit(onSubmit)}>
                {editingTaskId ? "Update Task" : "Add Task"}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      <div>
        <h4 className="font-medium mb-4">Configured Tasks</h4>

        {tasks.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-10">
              <p className="text-muted-foreground mb-4">
                No tasks configured
              </p>
              <Button
                onClick={() => form.setFocus("title")}
                variant="outline"
                className="flex items-center gap-2"
              >
                <PlusCircle className="h-4 w-4" />
                Add First Task
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <Card key={task.id}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-base">{task.title}</CardTitle>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => editTask(task)}
                      >
                        <PlusCircle className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteTask(task.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </div>
                  </div>
                  <CardDescription className="flex items-center gap-2">
                    {getPriorityBadge(task.priority)}
                    {task.dueDate && (
                      <span className="text-sm">
                        Expire: "PPP"
                      </span>
                    )}
                  </CardDescription>
                </CardHeader>
                {task.description && (
                  <CardContent className="pt-0">
                    <p className="text-sm">{task.description}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
