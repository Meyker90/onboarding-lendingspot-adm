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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProcessStage } from "@/lib/onboarding-types";
import { QuestionForm } from "@/components/ui/custom/question-form";
import { DocumentForm } from "@/components/ui/custom/document-form";
import { ApprovalForm } from "@/components/ui/custom/approval-form";
import { TaskForm } from "@/components/ui/custom/task-form";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "El nombre debe tener al menos 2 caracteres",
  }),
  description: z.string().optional(),
  limit_time: z.coerce.number().min(1, {
    message: "El tiempo límite debe ser al menos 1 hora",
  }),
  isOptional: z.boolean().default(false),
});

interface StageFormProps {
  stage: ProcessStage;
  onSave: (stage: ProcessStage) => void;
  onCancel: () => void;
}

export function StageForm({ stage, onSave, onCancel }: StageFormProps) {
  const [activeTab, setActiveTab] = useState("details");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: stage.name,
      description: stage.description || "",
      limit_time: stage.limit_time,
      isOptional: stage.isOptional,
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const updatedStage: ProcessStage = {
      ...stage,
      name: values.name,
      description: values.description || null,
      limit_time: values.limit_time,
      isOptional: values.isOptional,
    };

    onSave(updatedStage);
  };

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="details">Detalles</TabsTrigger>
          <TabsTrigger value="questions">Preguntas</TabsTrigger>
          <TabsTrigger value="documents">Documentos</TabsTrigger>
          <TabsTrigger value="approval">Aprobación</TabsTrigger>
          <TabsTrigger value="tasks">Tareas</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <Form {...form}>
            <form className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre de la Etapa</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ej: Bienvenida, Documentación, etc."
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Nombre descriptivo para identificar esta etapa
                    </FormDescription>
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
                        placeholder="Describe el propósito de esta etapa..."
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormDescription>
                      Breve descripción del propósito de esta etapa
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
                    <FormLabel>Tiempo Límite (horas)</FormLabel>
                    <FormControl>
                      <Input type="number" min={1} {...field} />
                    </FormControl>
                    <FormDescription>
                      Tiempo máximo para completar esta etapa (en horas)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="isOptional"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Etapa Opcional</FormLabel>
                      <FormDescription>
                        Si está marcada, esta etapa no será obligatoria para
                        completar el proceso
                      </FormDescription>
                    </div>
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </TabsContent>

        <TabsContent value="questions">
          <QuestionForm stage={stage} onUpdateStage={onSave} />
        </TabsContent>

        <TabsContent value="documents">
          <DocumentForm stage={stage} onUpdateStage={onSave} />
        </TabsContent>

        <TabsContent value="approval">
          <ApprovalForm stage={stage} onUpdateStage={onSave} />
        </TabsContent>

        <TabsContent value="tasks">
          <TaskForm stage={stage} onUpdateStage={onSave} />
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={form.handleSubmit(onSubmit)}>Save Stage</Button>
      </div>
    </div>
  );
}
