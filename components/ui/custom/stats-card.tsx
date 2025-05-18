import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  Building2,
  Clock,
  TrendingUp,
  Calendar,
  CheckCircle,
} from "lucide-react";

const metrics = {
  activeOnboarding: 6,
  completedThisMonth: 12,
  pendingTasks: 34,
  averageCompletionTime: "18 days",
  onboardingEfficiency: "85%",
  satisfactionRate: "92%",
};

export function StatsCards({
  type = "all",
}: {
  type: "tasks" | "onboardings" | "all";
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {(type == "all" || type == "onboardings") && (
        <>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Onboardings
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{metrics.activeOnboarding}</p>
              <p className="text-xs text-muted-foreground">
                +2 from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Completed This Month
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {metrics.completedThisMonth}
              </div>
              <p className="text-xs text-muted-foreground">
                +4 from last month
              </p>
            </CardContent>
          </Card>
        </>
      )}
      {(type == "all" || type == "tasks") && (
        <>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Pending Tasks
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.pendingTasks}</div>
              <p className="text-xs text-muted-foreground">
                8 with high priority
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Average Completion Time
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {metrics.averageCompletionTime}
              </div>
              <p className="text-xs text-muted-foreground">
                -2 days from last month
              </p>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
