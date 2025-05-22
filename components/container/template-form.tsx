"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { StagesList } from "@/components/container/stages-list"
import { ProcessStatus, type ProcessTemplate, type ProcessStage } from "@/lib/onboarding-types"
import { Loader2, Save } from "lucide-react"

// Mock data para demostración
const mockTemplates: Record<string, ProcessTemplate> = {
  "1": {
    id: "1",
    name: "Sales Manager Onboarding",
    role: "Sales Manager",
    stages: [
      {
        id: 1,
        name: "Welcome",
        description: "Introduction to the company",
        order: 1,
        questions: [],
        documents: [],
        approval: null,
        limit_time: 24,
        tasks: [],
        processId: "1",
        process: null,
        procesTemplate: {} as ProcessTemplate,
        processTemplateId: "1",
        isOptional: false,
        createdAt: new Date(),
      },
      {
        id: 2,
        name: "Documents",
        description: "Delivery of necessary documents",
        order: 2,
        questions: [],
        documents: [],
        approval: null,
        limit_time: 72,
        tasks: [],
        processId: "1",
        process: null,
        procesTemplate: {} as ProcessTemplate,
        processTemplateId: "1",
        isOptional: false,
        createdAt: new Date(),
      },
    ],
    createdAt: new Date(2023, 5, 15),
    updatedAt: new Date(),
    status: ProcessStatus.ACTIVE,
    isDefault: true,
  },
  "2": {
    id: "2",
    name: "Marketing Onboarding",
    role: "Marketing Manager",
    stages: [],
    createdAt: new Date(2023, 8, 22),
    updatedAt: new Date(),
    status: ProcessStatus.ACTIVE,
    isDefault: false,
  },
  "3": {
    id: "3",
    name: "Sales Executive Onboarding",
    role: "Sales Executive",
    stages: [],
    createdAt: new Date(2023, 10, 5),
    updatedAt: new Date(),
    status: ProcessStatus.PAUSED,
    isDefault: false,
  },
}

const formSchema = z.object({
  name: z.string().min(3, {
    message: "El nombre debe tener al menos 3 caracteres",
  }),
  role: z.string().optional(),
  isDefault: z.boolean().default(false),
})

interface TemplateFormProps {
  templateId?: string
}

export function TemplateForm({ templateId }: TemplateFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [stages, setStages] = useState<ProcessStage[]>([])
  const [activeTab, setActiveTab] = useState("details")

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      role: "",
      isDefault: false,
    },
  })

  useEffect(() => {
    if (templateId) {
      // Aquí se cargarían los datos del template desde la API
      const template = mockTemplates[templateId]
      if (template) {
        form.reset({
          name: template.name,
          role: template.role || "",
          isDefault: template.isDefault,
        })
        setStages(template.stages || [])
      }
    }
  }, [templateId, form])

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true)

    try {
      // Aquí se enviarían los datos a la API
      console.log("Guardando template:", {
        ...values,
        stages,
        status: ProcessStatus.ACTIVE,
      })

      // Simulamos una petición
      await new Promise((resolve) => setTimeout(resolve, 1000))

      router.push("/")
    } catch (error) {
      console.error("Error al guardar:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const addStage = () => {
    const newStage: ProcessStage = {
      id: Date.now(),
      name: `New Stage ${stages.length + 1}`,
      description: "",
      order: stages.length + 1,
      questions: [],
      documents: [],
      approval: null,
      limit_time: 24,
      tasks: [],
      processId: templateId || "",
      process: null,
      procesTemplate: {} as ProcessTemplate,
      processTemplateId: templateId || "",
      isOptional: false,
      createdAt: new Date(),
    }

    setStages([...stages, newStage])
  }

  const updateStage = (updatedStage: ProcessStage) => {
    setStages(stages.map((stage) => (stage.id === updatedStage.id ? updatedStage : stage)))
  }

  const removeStage = (stageId: number) => {
    setStages(stages.filter((stage) => stage.id !== stageId))
  }

  const reorderStages = (reorderedStages: ProcessStage[]) => {
    // Actualizar el orden de las etapas
    const updatedStages = reorderedStages.map((stage, index) => ({
      ...stage,
      order: index + 1,
    }))
    setStages(updatedStages)
  }

  return (
    <div>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="stages">Stages</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <Card>
            <CardContent className="pt-6">
              <Form {...form}>
                <form className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Template Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: Onboarding for Developers" {...field} />
                        </FormControl>
                        <FormDescription>
                          Descriptive name to identify this onboarding process
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Role (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: Developer, Designer, etc." {...field} />
                        </FormControl>
                        <FormDescription>Role to be assigned to this onboarding process</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="isDefault"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>Default Template</FormLabel>
                          <FormDescription>
                            Set as the default template for new processes
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />
                </form>
              </Form>
            </CardContent>
          </Card>

          <div className="mt-6 flex justify-between">
            <Button variant="outline" onClick={() => router.push("/")}>
              Cancel
            </Button>
            <Button onClick={() => setActiveTab("stages")}>Continue to Stages</Button>
          </div>
        </TabsContent>

        <TabsContent value="stages">
          <StagesList
            stages={stages}
            onAddStage={addStage}
            onUpdateStage={updateStage}
            onRemoveStage={removeStage}
            onReorderStages={reorderStages}
          />

          <div className="mt-6 flex justify-between">
            <Button variant="outline" onClick={() => setActiveTab("details")}>
              Back to Details
            </Button>
            <Button onClick={() => setActiveTab("preview")}>Continue to Preview</Button>
          </div>
        </TabsContent>

        <TabsContent value="preview">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium">Preview Process</h3>
                  <p className="text-muted-foreground">Here is how your onboarding process will look for users</p>
                </div>

                <div className="border rounded-lg p-6">
                  <h4 className="text-xl font-semibold mb-4">{form.watch("name")}</h4>

                  {stages.length > 0 ? (
                    <div className="space-y-4">
                      {stages.map((stage, index) => (
                        <div key={stage.id} className="border rounded-md p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-medium">
                              {index + 1}
                            </div>
                            <h5 className="font-medium">{stage.name}</h5>
                          </div>
                          {stage.description && (
                            <p className="text-muted-foreground text-sm ml-11">{stage.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      No stages defined for this process
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 flex justify-between">
            <Button variant="outline" onClick={() => setActiveTab("stages")}>
              Back to Stages
            </Button>
            <Button onClick={form.handleSubmit(onSubmit)} disabled={isLoading} className="gap-2">
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Template
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
