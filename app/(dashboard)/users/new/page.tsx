import { AddUserForm } from "@/components/container/add-user-form";
import { Form } from "@/components/ui/form";
import React from "react";

function NewUserPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mt-2">Add new user</h1>
      <p className="text-muted-foreground mt-1">
        Create a new user to access the platform.
      </p>
      <AddUserForm />
    </div>
  );
}

export default NewUserPage;
