import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, StepForward, User } from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

function CandidateDashboard({ user }: { user: User }) {
  const progress = 40;
  const totalPhases = 5;
  const completedPhases = 2;

  return (
    <>
      <article className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome {user.name}
          </h1>
          <p className="text-muted-foreground">
            Here is a summary of your onboarding process.
          </p>
        </div>
        <Button className="text-md">
          <StepForward strokeWidth={2.5} className="mr-1 h-4 w-4" />
          Continue onboarding
        </Button>
      </article>
      <section>
        <article className="grid grid-cols-3 gap-4 my-4">
          <Card className="col-span-2 border-none shadow-none">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Onboarding Progress
              </CardTitle>
              {/* <User className="h-4 w-4 text-muted-foreground" /> */}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{progress}%</div>
              <Progress value={progress} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-2">
                {completedPhases} of {totalPhases} phases completed
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Time Remaining
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5 days</div>
              <p className="text-xs text-muted-foreground mt-2">
                To complete the process
              </p>
            </CardContent>
          </Card>
        </article>
        <article className="mt-6">
          <Card className="px-3">
            <CardHeader>
              <CardTitle className="text-xl">Onboarding Status</CardTitle>
              <CardDescription className="text-md">
                Your progress in the onboarding process
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="mr-2 h-5 w-5 text-green-500" />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="font-medium">Personal Information</p>
                      <span className="text-green-500">Completed</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Personal data basics
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="mr-2 h-5 w-5 text-green-500" />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="font-medium">Professional Information</p>
                      <span className="text-green-500">Completed</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Professional experience and skills
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-2 h-5 w-5 text-yellow-500" />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="font-medium">Legal Documents</p>
                      <span className="text-yellow-500">In progress</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Identity and permissions documents
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-2 h-5 w-5 text-gray-300" />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="font-medium">Banking Information</p>
                      <span className="text-gray-500">Pending</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Banking data for payment
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Link href="/onboarding">
                <Button>Continue where you left off</Button>
              </Link>
            </CardFooter>
          </Card>
        </article>
      </section>
    </>
  );
}

export default CandidateDashboard;
