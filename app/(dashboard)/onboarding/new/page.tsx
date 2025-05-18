import { TemplateForm } from "@/components/container/template-form"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewTemplatePage() {
  return (
    <div className="container mx-auto py-10">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" className="flex items-center gap-1 pl-0">
            <ChevronLeft className="h-4 w-4" />
            Go Back
          </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight mt-2">Create new onboarding template</h1>
        <p className="text-muted-foreground mt-1">
          Create a new onboarding template to guide users through the onboarding process.
        </p>
      </div>

      <TemplateForm />
    </div>
  )
}
