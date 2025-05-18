"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { type ProcessStage, type Question, type QuestionOption, QuestionType } from "@/lib/onboarding-types"
import { PlusCircle, Trash2, Plus, X } from "lucide-react"

const questionFormSchema = z.object({
  text: z.string().min(3, {
    message: "La pregunta debe tener al menos 3 caracteres",
  }),
  type: z.nativeEnum(QuestionType),
  isRequired: z.boolean().default(true),
})

interface QuestionFormProps {
  stage: ProcessStage
  onUpdateStage: (stage: ProcessStage) => void
}

export function QuestionForm({ stage, onUpdateStage }: QuestionFormProps) {
  const [questions, setQuestions] = useState<Question[]>(stage.questions || [])
  const [editingQuestionId, setEditingQuestionId] = useState<number | null>(null)
  const [options, setOptions] = useState<string[]>([])

  const form = useForm<z.infer<typeof questionFormSchema>>({
    resolver: zodResolver(questionFormSchema),
    defaultValues: {
      text: "",
      type: QuestionType.TEXT,
      isRequired: true,
    },
  })

  const resetForm = () => {
    form.reset({
      text: "",
      type: QuestionType.TEXT,
      isRequired: true,
    })
    setOptions([])
    setEditingQuestionId(null)
  }

  const editQuestion = (question: Question) => {
    form.reset({
      text: question.text,
      type: question.type,
      isRequired: question.isRequired,
    })

    if (question.options && question.options.length > 0) {
      setOptions(question.options.map((opt) => opt.value))
    } else {
      setOptions([])
    }

    setEditingQuestionId(question.id)
  }

  const deleteQuestion = (questionId: number) => {
    const updatedQuestions = questions.filter((q) => q.id !== questionId)
    setQuestions(updatedQuestions)

    const updatedStage: ProcessStage = {
      ...stage,
      questions: updatedQuestions,
    }

    onUpdateStage(updatedStage)
  }

  const addOption = () => {
    setOptions([...options, ""])
  }

  const updateOption = (index: number, value: string) => {
    const newOptions = [...options]
    newOptions[index] = value
    setOptions(newOptions)
  }

  const removeOption = (index: number) => {
    const newOptions = [...options]
    newOptions.splice(index, 1)
    setOptions(newOptions)
  }

  const onSubmit = (values: z.infer<typeof questionFormSchema>) => {
    let updatedQuestions: Question[]

    // Crear opciones si es necesario
    const questionOptions: QuestionOption[] = []
    if (values.type === QuestionType.MULTIPLE_CHOICE || values.type === QuestionType.CHECKBOX) {
      options.forEach((optValue, index) => {
        questionOptions.push({
          id: Date.now() + index,
          value: optValue,
          options_id: editingQuestionId || Date.now(),
          option: {} as Question,
          answer_option: null,
        })
      })
    }

    if (editingQuestionId) {
      // Actualizar pregunta existente
      updatedQuestions = questions.map((q) => {
        if (q.id === editingQuestionId) {
          return {
            ...q,
            text: values.text,
            type: values.type,
            isRequired: values.isRequired,
            options: questionOptions.length > 0 ? questionOptions : [],
          }
        }
        return q
      })
    } else {
      // Crear nueva pregunta
      const newQuestion: Question = {
        id: Date.now(),
        text: values.text,
        type: values.type,
        options: questionOptions.length > 0 ? questionOptions : [],
        isRequired: values.isRequired,
        stage: {} as ProcessStage,
        stageId: stage.id,
        order: questions.length + 1,
        user_response: null,
        createdAt: new Date(),
      }

      updatedQuestions = [...questions, newQuestion]
    }

    setQuestions(updatedQuestions)

    const updatedStage: ProcessStage = {
      ...stage,
      questions: updatedQuestions,
    }

    onUpdateStage(updatedStage)
    resetForm()
  }

  const needsOptions =
    form.watch("type") === QuestionType.MULTIPLE_CHOICE || form.watch("type") === QuestionType.CHECKBOX

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">Preguntas</h3>

        <Form {...form}>
          <form className="space-y-6">
            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Texto de la Pregunta</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: ¿Cuál es tu experiencia previa?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Pregunta</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un tipo" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={QuestionType.TEXT}>Texto</SelectItem>
                      <SelectItem value={QuestionType.MULTIPLE_CHOICE}>Opción Múltiple</SelectItem>
                      <SelectItem value={QuestionType.CHECKBOX}>Casillas de Verificación</SelectItem>
                      <SelectItem value={QuestionType.DATE}>Fecha</SelectItem>
                      <SelectItem value={QuestionType.FILE}>Archivo</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>El tipo de respuesta que se espera para esta pregunta</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {needsOptions && (
              <div className="space-y-3">
                <FormLabel>Opciones</FormLabel>
                <FormDescription>Añade las opciones para esta pregunta</FormDescription>

                {options.map((option, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      value={option}
                      onChange={(e) => updateOption(index, e.target.value)}
                      placeholder={`Opción ${index + 1}`}
                    />
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeOption(index)}>
                      <X className="h-4 w-4" />
                      <span className="sr-only">Eliminar opción</span>
                    </Button>
                  </div>
                ))}

                <Button type="button" variant="outline" size="sm" onClick={addOption} className="mt-2">
                  <Plus className="h-4 w-4 mr-2" />
                  Añadir Opción
                </Button>
              </div>
            )}

            <FormField
              control={form.control}
              name="isRequired"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Pregunta Obligatoria</FormLabel>
                    <FormDescription>
                      Si está marcada, esta pregunta debe ser respondida para completar la etapa
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2">
              {editingQuestionId && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              )}
              <Button type="button" onClick={form.handleSubmit(onSubmit)}>
                {editingQuestionId ? "Actualizar Pregunta" : "Añadir Pregunta"}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      <div>
        <h4 className="font-medium mb-4">Preguntas Configuradas</h4>

        {questions.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-10">
              <p className="text-muted-foreground mb-4">No hay preguntas configuradas</p>
              <Button onClick={() => form.setFocus("text")} variant="outline" className="flex items-center gap-2">
                <PlusCircle className="h-4 w-4" />
                Añadir Primera Pregunta
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {questions.map((question) => (
              <Card key={question.id}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-base">{question.text}</CardTitle>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => editQuestion(question)}>
                        <PlusCircle className="h-4 w-4" />
                        <span className="sr-only">Editar</span>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteQuestion(question.id)}>
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Eliminar</span>
                      </Button>
                    </div>
                  </div>
                  <CardDescription>
                    Tipo: {question.type}
                    {question.isRequired && " • Obligatorio"}
                  </CardDescription>
                </CardHeader>
                {question.options && question.options.length > 0 && (
                  <CardContent className="pt-0">
                    <div className="text-sm">
                      <p className="font-medium mb-1">Opciones:</p>
                      <ul className="list-disc pl-5">
                        {question.options.map((opt) => (
                          <li key={opt.id}>{opt.value}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
