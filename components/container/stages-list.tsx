"use client"

import { useState } from "react"
import type { ProcessStage } from "@/lib/onboarding-types.ts"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { StageForm } from "./stages-form"
import { PlusCircle, GripVertical, ChevronDown, ChevronUp, Edit, Trash2 } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface StagesListProps {
  stages: ProcessStage[]
  onAddStage: () => void
  onUpdateStage: (stage: ProcessStage) => void
  onRemoveStage: (stageId: number) => void
  onReorderStages: (stages: ProcessStage[]) => void
}

export function StagesList({ stages, onAddStage, onUpdateStage, onRemoveStage, onReorderStages }: StagesListProps) {
  const [editingStageId, setEditingStageId] = useState<number | null>(null)
  const [deleteStageId, setDeleteStageId] = useState<number | null>(null)

  const handleMoveUp = (index: number) => {
    if (index === 0) return

    const newStages = [...stages]
    const temp = newStages[index]
    newStages[index] = newStages[index - 1]
    newStages[index - 1] = temp

    onReorderStages(newStages)
  }

  const handleMoveDown = (index: number) => {
    if (index === stages.length - 1) return

    const newStages = [...stages]
    const temp = newStages[index]
    newStages[index] = newStages[index + 1]
    newStages[index + 1] = temp

    onReorderStages(newStages)
  }

  const handleEditStage = (stage: ProcessStage) => {
    setEditingStageId(stage.id)
  }

  const handleDeleteStage = (stageId: number) => {
    setDeleteStageId(stageId)
  }

  const confirmDeleteStage = () => {
    if (deleteStageId !== null) {
      onRemoveStage(deleteStageId)
      setDeleteStageId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Etapas del Proceso</h3>
        <Button onClick={onAddStage} className="flex items-center gap-2">
          <PlusCircle className="h-4 w-4" />
          Añadir Etapa
        </Button>
      </div>

      {stages.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-10">
            <p className="text-muted-foreground mb-4">No hay etapas definidas para este proceso</p>
            <Button onClick={onAddStage} variant="outline" className="flex items-center gap-2">
              <PlusCircle className="h-4 w-4" />
              Añadir Primera Etapa
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Accordion type="multiple" className="space-y-4">
          {stages.map((stage, index) => (
            <AccordionItem key={stage.id} value={stage.id.toString()} className="border rounded-lg overflow-hidden">
              <div className="flex items-center border-b">
                <div className="p-3 text-muted-foreground cursor-move">
                  <GripVertical className="h-5 w-5" />
                </div>
                <AccordionTrigger className="py-4 px-2 hover:no-underline flex-1">
                  <div className="flex items-center gap-3 text-left">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-medium">{stage.name}</h4>
                      {stage.description && <p className="text-muted-foreground text-sm">{stage.description}</p>}
                    </div>
                  </div>
                </AccordionTrigger>
                <div className="flex items-center gap-1 p-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleMoveUp(index)
                    }}
                    disabled={index === 0}
                  >
                    <ChevronUp className="h-4 w-4" />
                    <span className="sr-only">Mover arriba</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleMoveDown(index)
                    }}
                    disabled={index === stages.length - 1}
                  >
                    <ChevronDown className="h-4 w-4" />
                    <span className="sr-only">Mover abajo</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleEditStage(stage)
                    }}
                  >
                    <Edit className="h-4 w-4" />
                    <span className="sr-only">Editar</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDeleteStage(stage.id)
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Eliminar</span>
                  </Button>
                </div>
              </div>
              <AccordionContent className="p-4">
                {editingStageId === stage.id ? (
                  <StageForm
                    stage={stage}
                    onSave={(updatedStage) => {
                      onUpdateStage(updatedStage)
                      setEditingStageId(null)
                    }}
                    onCancel={() => setEditingStageId(null)}
                  />
                ) : (
                  <div className="space-y-6">
                    <div>
                      <h5 className="font-medium mb-2">Preguntas</h5>
                      {stage.questions && stage.questions.length > 0 ? (
                        <div className="space-y-2">
                          {stage.questions.map((question) => (
                            <div key={question.id} className="border rounded-md p-3">
                              <div className="flex justify-between">
                                <div>
                                  <p>{question.text}</p>
                                  <p className="text-sm text-muted-foreground">
                                    Tipo: {question.type}
                                    {question.isRequired && " • Obligatorio"}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-sm">No hay preguntas definidas</p>
                      )}
                    </div>

                    <div>
                      <h5 className="font-medium mb-2">Documentos Requeridos</h5>
                      {stage.documents && stage.documents.length > 0 ? (
                        <div className="space-y-2">
                          {stage.documents.map((doc) => (
                            <div key={doc.id} className="border rounded-md p-3">
                              <div className="flex justify-between">
                                <div>
                                  <p>{doc.name}</p>
                                  <p className="text-sm text-muted-foreground">
                                    Formato: {doc.format.join(", ")}
                                    {doc.isRequired && " • Obligatorio"}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-sm">No hay documentos requeridos</p>
                      )}
                    </div>

                    <div>
                      <h5 className="font-medium mb-2">Aprobación</h5>
                      {stage.approval ? (
                        <div className="border rounded-md p-3">
                          <p>Requiere aprobación</p>
                          <p className="text-sm text-muted-foreground">
                            Tiempo límite: {stage.approval.limit_time} horas
                          </p>
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-sm">No requiere aprobación</p>
                      )}
                    </div>

                    <Button onClick={() => handleEditStage(stage)} variant="outline" className="w-full">
                      Editar Etapa
                    </Button>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}

      <AlertDialog open={deleteStageId !== null} onOpenChange={(open) => !open && setDeleteStageId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción eliminará la etapa y todos sus contenidos. Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeleteStage} className="bg-destructive text-destructive-foreground">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
