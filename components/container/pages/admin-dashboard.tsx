import { Button } from "@/components/ui/button";
import { FileText, PlusCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatsCards } from "@/components/ui/custom/stats-card";
import { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import UsersTable from "../users-table";
import { EmployeeOnboardingCard, onboardingData } from "./admin-onboarding";

function AdminDashboard({ user }: { user: User }) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <>
      <article className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome {user.name}
          </h1>
          <p className="text-muted-foreground">
            Here is a summary of users onboarding and tasks in Lending Spot.
          </p>
        </div>
        <Link href="/onboarding/new">
          <Button className="text-md">
            <PlusCircle strokeWidth={2.5} className="mr-1 h-4 w-4" />
            New Process
          </Button>
        </Link>
      </article>
      <Tabs
        defaultValue={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="onboardings">Onboardings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <StatsCards type="all" />
          <div className="gri w-full grid-cls-2 gap-2">
          
          <UsersTable limit={6} />
          <div className="grid gap-4 mt-4">
                      {onboardingData.map((employee) => (
                        <EmployeeOnboardingCard key={employee.id} employee={employee} />
                      ))}
                      {onboardingData.length === 0 && (
                        <div className="flex h-[200px] w-full items-center justify-center rounded-md border border-dashed">
                          <div className="flex flex-col items-center gap-1 text-center">
                            <FileText className="h-10 w-10 text-muted-foreground" />
                            <h3 className="text-lg font-medium">No results found</h3>
                            <p className="text-sm text-muted-foreground">
                              Try adjusting your filters or search for another term
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
          </div>
        </TabsContent>
        <TabsContent value="tasks">
          <StatsCards type="tasks" />
        </TabsContent>
        <TabsContent value="onboardings">
          <StatsCards type="onboardings" />
        </TabsContent>
      </Tabs>
    </>
  );
}

export default AdminDashboard;
