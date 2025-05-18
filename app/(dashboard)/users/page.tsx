"use client";

import UsersTable from "@/components/container/users-table";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/stores/user-store";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

function Page() {
  const { user } = useUserStore();
  if (!user) redirect("/login");

  return (
    <section className="">
      <article className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Users Management
          </h1>
          <p className="text-muted-foreground">
            Manage users, roles and permissions from one place.
          </p>
        </div>
        <Link href="/onboarding/new">
          <Button className="text-md">
            <UserPlus strokeWidth={2.5} className="mr-1 h-4 w-4" />
            New User
          </Button>
        </Link>
      </article>
      <UsersTable />
    </section>
  );
}

export default Page;
