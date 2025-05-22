"use client"

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ProcessStatus, ProcessTemplate } from "@/lib/onboarding-types";
import { Copy, Edit, MoreHorizontal, Pause, Play, PlusCircle, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const mockTemplates: ProcessTemplate[] = [
  {
    id: "1",
    name: "Sales Manager Onboarding",
    role: "Sales Manager",
    stages: [],
    createdAt: new Date(2023, 5, 15),
    updatedAt: new Date(),
    status: ProcessStatus.ACTIVE,
    isDefault: true,
  },
  {
    id: "2",
    name: "Marketing Onboarding",
    role: "Marketing Manager",
    stages: [],
    createdAt: new Date(2023, 8, 22),
    updatedAt: new Date(),
    status: ProcessStatus.ACTIVE,
    isDefault: false,
  },
  {
    id: "3",
    name: "Sales Executive Onboarding",
    role: "Sales Executive",
    stages: [],
    createdAt: new Date(2023, 10, 5),
    updatedAt: new Date(),
    status: ProcessStatus.PAUSED,
    isDefault: false,
  },
]

export default function Home() {

  const [templates, setTemplates] = useState<ProcessTemplate[]>([])

  useEffect(() => {
    // Aquí se cargarían los templates desde la API
    setTemplates(mockTemplates)
  }, [])

  const toggleStatus = (id: string) => {
    setTemplates(
      templates.map((template) => {
        if (template.id === id) {
          const newStatus = template.status === ProcessStatus.ACTIVE ? ProcessStatus.PAUSED : ProcessStatus.ACTIVE
          return { ...template, status: newStatus }
        }
        return template
      }),
    )
  }

  const duplicateTemplate = (id: string) => {
    const templateToDuplicate = templates.find((t) => t.id === id)
    if (templateToDuplicate) {
      const newTemplate: ProcessTemplate = {
        ...templateToDuplicate,
        id: `${Date.now()}`,
        name: `${templateToDuplicate.name} (Copia)`,
        isDefault: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setTemplates([...templates, newTemplate])
    }
  }

  const deleteTemplate = (id: string) => {
    setTemplates(templates.filter((t) => t.id !== id))
  }

  const getStatusBadge = (status: ProcessStatus) => {
    switch (status) {
      case ProcessStatus.ACTIVE:
        return <Badge className="bg-green-500">Active</Badge>
      case ProcessStatus.PAUSED:
        return <Badge variant="outline">Paused</Badge>
      case ProcessStatus.COMPLETED:
        return <Badge variant="secondary">Completed</Badge>
      case ProcessStatus.CANCELLED:
        return <Badge variant="destructive">Cancelled</Badge>
      default:
        return null
    }
  }

  return (
    <>
      <article className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Manage Templates
          </h1>
          <p className="text-muted-foreground">
            Create and manage templates for your onboarding processes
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-8 gap-8">
        {templates.map((template) => (
          <Card key={template.id}>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{template.name}</CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-5 w-5" />
                      <span className="sr-only">Quick actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <Link href={`/templates/edit/${template.id}`}>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                    </Link>
                    <DropdownMenuItem onClick={() => toggleStatus(template.id)}>
                      {template.status === ProcessStatus.ACTIVE ? (
                        <>
                          <Pause className="mr-2 h-4 w-4" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="mr-2 h-4 w-4" />
                          Activate
                        </>
                      )}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => duplicateTemplate(template.id)}
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive"
                      onClick={() => deleteTemplate(template.id)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <CardDescription>
                {template.role || "No role specified"}
                {template.isDefault && (
                  <Badge variant="outline" className="ml-2">
                    Default
                  </Badge>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm">
                <span>Status: {getStatusBadge(template.status)}</span>
                <span className="text-muted-foreground">
                  {template.updatedAt.toLocaleDateString()}
                </span>
              </div>
            </CardContent>
            <CardFooter className="pt-3">
              <Link href={`/templates/edit/${template.id}`} className="w-full">
                <Button variant="outline" className="w-full">
                  Configure
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
