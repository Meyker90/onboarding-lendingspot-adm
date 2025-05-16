import { Button } from "@/components/ui/button";
import { PlusCircle, RefreshCw } from "lucide-react";
import React from "react";

function AdminOnboarding() {
  return (
    <>
      <article className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Onboarding Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage and supervise all onboarding processes for new employees
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button className="text-md">
            <PlusCircle strokeWidth={2.5} className="mr-1 h-4 w-4" />
            New Process
          </Button>
        </div>
      </article>
    </>
  );
}

export default AdminOnboarding;
