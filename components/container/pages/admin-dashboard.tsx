import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatsCards } from "@/components/ui/custom/stats-card";
import { useState } from "react";
import Link from "next/link";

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
        </Button></Link>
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
