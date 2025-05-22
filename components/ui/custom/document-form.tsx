"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { ProcessStage, DocumentRequirement } from "@/lib/onboarding-types"
import { PlusCircle, Trash2, X } from "lucide-react"

const documentFormSchema = z.object({
  name: z.string().min(3, {
    message: "El nombre debe tener al menos 3 caracteres",
  }),
  description: z.string().optional(),
  formats: z.array(z.string()).min(1, {
    message: "Debe especificar al menos un formato",
  }),
  maxSize: z.coerce.number().min(1, {
    message: "El tamaño máximo debe ser al menos 1 MB",
  }),
  isRequired: z.boolean().default(true),
})

interface DocumentFormProps {
  stage: ProcessStage
  onUpdateStage: (stage: ProcessStage) => void
}

export function DocumentForm({ stage, onUpdateStage }: DocumentFormProps) {
  const [documents, setDocuments] = useState<DocumentRequirement[]>(stage.documents || [])
  const [editingDocumentId, setEditingDocumentId] = useState<number | null>(null)
  const [formatInput, setFormatInput] = useState("")
  const [formats, setFormats] = useState<string[]>([])

  const form = useForm<z.infer<typeof documentFormSchema>>({
    resolver: zodResolver(documentFormSchema),
    defaultValues: {
      name: "",
      description: "",
      formats: [],
      maxSize: 10,
      isRequired: true,
    },
  })

  const resetForm = () => {
    form.reset({
      name: "",
      description: "",
      formats: [],
      maxSize: 10,
      isRequired: true,
    })
    setFormats([])
    setFormatInput("")
    setEditingDocumentId(null)
  }

  const editDocument = (document: DocumentRequirement) => {
    form.reset({
      name: document.name,
      description: document.description || "",
      formats: document.format,
      maxSize: document.maxSize,
      isRequired: document.isRequired,
    })

    setFormats(document.format)
    setEditingDocumentId(document.id)
  }

  const deleteDocument = (documentId: number) => {
    const updatedDocuments = documents.filter((d) => d.id !== documentId)
    setDocuments(updatedDocuments)

    const updatedStage: ProcessStage = {
      ...stage,
      documents: updatedDocuments,
    }

    onUpdateStage(updatedStage)
  }

  const addFormat = () => {
    if (formatInput.trim() && !formats.includes(formatInput.trim())) {
      const newFormats = [...formats, formatInput.trim()]
      setFormats(newFormats)
      form.setValue("formats", newFormats)
      setFormatInput("")
    }
  }

  const removeFormat = (format: string) => {
    const newFormats = formats.filter((f) => f !== format)
    setFormats(newFormats)
    form.setValue("formats", newFormats)
  }

  const onSubmit = (values: z.infer<typeof documentFormSchema>) => {
    let updatedDocuments: DocumentRequirement[]

    if (editingDocumentId) {
      // Actualizar documento existente
      updatedDocuments = documents.map((d) => {
        if (d.id === editingDocumentId) {
          return {
            ...d,
            name: values.name,
            description: values.description || null,
            format: values.formats,
            maxSize: values.maxSize,
            isRequired: values.isRequired,
          }
        }
        return d
      })
    } else {
      // Crear nuevo documento
      const newDocument: DocumentRequirement = {
        id: Date.now(),
        name: values.name,
        description: values.description || null,
        format: values.formats,
        maxSize: values.maxSize,
        isRequired: values.isRequired,
        stage: {} as ProcessStage,
        stageId: stage.id,
        uploaded_document: null,
        createdAt: new Date(),
      }

      updatedDocuments = [...documents, newDocument]
    }

    setDocuments(updatedDocuments)

    const updatedStage: ProcessStage = {
      ...stage,
      documents: updatedDocuments,
    }

    onUpdateStage(updatedStage)
    resetForm()
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">Documentos Requeridos</h3>

        <Form {...form}>
          <form className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre del Documento</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: Identificación, CV, etc." {...field} />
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
                  <FormLabel>Descripción (Opcional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe los requisitos del documento..."
                      {...field}
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormDescription>Instrucciones adicionales para este documento</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="formats"
              render={() => (
                <FormItem>
                  <FormLabel>Formatos Permitidos</FormLabel>
                  <div className="flex gap-2">
                    <FormControl>
                      <Input
                        placeholder="Ej: PDF, JPG, etc."
                        value={formatInput}
                        onChange={(e) => setFormatInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault()
                            addFormat()
                          }
                        }}
                      />
                    </FormControl>
                    <Button type="button" onClick={addFormat}>
                      Añadir
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formats.map((format) => (
                      <Badge key={format} variant="secondary" className="flex items-center gap-1">
                        {format}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 p-0 ml-1"
                          onClick={() => removeFormat(format)}
                        >
                          <X className="h-3 w-3" />
                          <span className="sr-only">Eliminar</span>
                        </Button>
                      </Badge>
                    ))}
                  </div>
                  <FormDescription>Formatos de archivo aceptados para este documento</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="maxSize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tamaño Máximo (MB)</FormLabel>
                  <FormControl>
                    <Input type="number" min={1} {...field} />
                  </FormControl>
                  <FormDescription>Tamaño máximo permitido para el archivo en megabytes</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="isRequired"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Documento Obligatorio</FormLabel>
                    <FormDescription>
                      Si está marcado, este documento debe ser subido para completar la etapa
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2">
              {editingDocumentId && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              )}
              <Button type="button" onClick={form.handleSubmit(onSubmit)}>
                {editingDocumentId ? "Update Document" : "Add Document"}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      <div>
        <h4 className="font-medium mb-4">Documentos Configurados</h4>

        {documents.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-10">
              <p className="text-muted-foreground mb-4">No hay documentos configurados</p>
              <Button onClick={() => form.setFocus("name")} variant="outline" className="flex items-center gap-2">
                <PlusCircle className="h-4 w-4" />
                Añadir Primer Documento
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {documents.map((document) => (
              <Card key={document.id}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-base">{document.name}</CardTitle>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => editDocument(document)}>
                        <PlusCircle className="h-4 w-4" />
                        <span className="sr-only">Editar</span>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteDocument(document.id)}>
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Eliminar</span>
                      </Button>
                    </div>
                  </div>
                  <CardDescription>{document.isRequired ? "Obligatorio" : "Opcional"}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  {document.description && <p className="text-sm mb-2">{document.description}</p>}
                  <div className="flex flex-wrap gap-2">
                    {document.format.map((format) => (
                      <Badge key={format} variant="outline">
                        {format}
                      </Badge>
                    ))}
                    <Badge variant="outline">Máx: {document.maxSize} MB</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
