"use client";

import { TemplateForm } from "@/components/container/template-form";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import {useRouter} from "next/navigation";

export default function NewTemplatePage() {

  const Router = useRouter();

  return (
    <div className="">
      {/* <div className="mb-8">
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
      </div> */}
      <div className="mb-8">
        <Button onClick={() => Router.back()} variant="ghost" className="flex items-center gap-1 pl-0">
          <ChevronLeft className="h-4 w-4" />
          Go Back
        </Button>
        <h1 className="text-3xl font-bold tracking-tight mt-2">
          Edit onboarding template
        </h1>
        <p className="text-muted-foreground mt-1">
          Modify the onboarding template to suit your needs.
        </p>
      </div>

      <TemplateForm />
    </div>
  );
}
