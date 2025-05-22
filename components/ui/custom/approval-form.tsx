"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { ProcessStage, ApprovalRequirement } from "@/lib/onboarding-types"

const approvalFormSchema = z.object({
  requiresApproval: z.boolean().default(false),
  approverId: z.string().optional(),
  limit_time: z.coerce.number().min(1, {
    message: "El tiempo límite debe ser al menos 1 hora",
  }),
})

interface ApprovalFormProps {
  stage: ProcessStage
  onUpdateStage: (stage: ProcessStage) => void
}

export function ApprovalForm({ stage, onUpdateStage }: ApprovalFormProps) {
  const [approval, setApproval] = useState<ApprovalRequirement | null>(stage.approval || null)

  const form = useForm<z.infer<typeof approvalFormSchema>>({
    resolver: zodResolver(approvalFormSchema),
    defaultValues: {
      requiresApproval: !!stage.approval,
      approverId: stage.approval?.approverId || "",
      limit_time: stage.approval?.limit_time || 24,
    },
  })

  const requiresApproval = form.watch("requiresApproval")

  const onSubmit = (values: z.infer<typeof approvalFormSchema>) => {
    let updatedApproval: ApprovalRequirement | null = null

    if (values.requiresApproval) {
      updatedApproval = {
        id: approval?.id || Date.now(),
        stage: {} as ProcessStage,
        stageId: stage.id,
        approverId: values.approverId || "",
        isApproved: null,
        limit_time: values.limit_time,
        comments: null,
        approvedAt: null,
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    }

    setApproval(updatedApproval)

    const updatedStage: ProcessStage = {
      ...stage,
      approval: updatedApproval,
    }

    onUpdateStage(updatedStage)
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">Configuración de Aprobación</h3>

        <Form {...form}>
          <form className="space-y-6">
            <FormField
              control={form.control}
              name="requiresApproval"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Requiere Aprobación</FormLabel>
                    <FormDescription>
                      Si está marcado, esta etapa requerirá aprobación para ser completada
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />

            {requiresApproval && (
              <>
                <FormField
                  control={form.control}
                  name="approverId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ID del Aprobador (Opcional)</FormLabel>
                      <FormControl>
                        <Input placeholder="ID del usuario aprobador" {...field} value={field.value || ""} />
                      </FormControl>
                      <FormDescription>
                        ID del usuario que aprobará esta etapa (puede dejarse en blanco para asignar después)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="limit_time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tiempo Límite para Aprobación (horas)</FormLabel>
                      <FormControl>
                        <Input type="number" min={1} {...field} />
                      </FormControl>
                      <FormDescription>
                        Tiempo máximo para que el aprobador tome una decisión (en horas)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            <div className="flex justify-end">
              <Button type="button" onClick={form.handleSubmit(onSubmit)}>
                Guardar Configuración
              </Button>
            </div>
          </form>
        </Form>
      </div>

      <div>
        <h4 className="font-medium mb-4">Configuración Actual</h4>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Estado de Aprobación</CardTitle>
            <CardDescription>
              {approval ? "Esta etapa requiere aprobación" : "Esta etapa no requiere aprobación"}
            </CardDescription>
          </CardHeader>
          {approval && (
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Aprobador:</span>
                  <span className="text-sm">{approval.approverId || "No asignado"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Tiempo límite:</span>
                  <span className="text-sm">{approval.limit_time} horas</span>
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  )
}
