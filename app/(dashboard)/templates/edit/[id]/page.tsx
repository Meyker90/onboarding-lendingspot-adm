import { TemplateForm } from "@/components/container/template-form"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function EditTemplatePage({ params }: { params: any }) {
  if (!params.id) return null
  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <Link href="/templates">
          <Button variant="ghost" className="flex items-center gap-1 pl-0">
            <ChevronLeft className="h-4 w-4" />
            Templates
          </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight mt-2">Edit onboarding template</h1>
        <p className="text-muted-foreground mt-1">
          Modify the onboarding template to suit your needs.
        </p>
      </div>

      <TemplateForm templateId={params.id} />
    </div>
  )
}
