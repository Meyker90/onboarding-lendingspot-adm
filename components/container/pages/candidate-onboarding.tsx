"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function OnboardingPage() {
  const [activeTab, setActiveTab] = useState("personal");

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const getNextTab = () => {
    const tabs = [
      "personal",
      "professional",
      "documents",
      "banking",
      "preferences",
    ];
    const currentIndex = tabs.indexOf(activeTab);
    if (currentIndex < tabs.length - 1) {
      return tabs[currentIndex + 1];
    }
    return null;
  };

  const getPrevTab = () => {
    const tabs = [
      "personal",
      "professional",
      "documents",
      "banking",
      "preferences",
    ];
    const currentIndex = tabs.indexOf(activeTab);
    if (currentIndex > 0) {
      return tabs[currentIndex - 1];
    }
    return null;
  };

  const nextTab = getNextTab();
  const prevTab = getPrevTab();

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight">
            Onboarding Process
          </h2>
          <p className="text-muted-foreground">
            Complete all phases to finish your incorporation
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Onboarding Progress</CardTitle>
          <CardDescription>
            Your progress in the onboarding process
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={40} className="h-2" />
            <div className="grid grid-cols-5 gap-2 text-center text-xs">
              <div className="flex flex-col items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mb-1" />
                <span className="font-medium">Personal</span>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mb-1" />
                <span className="font-medium">Offer Details</span>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="h-5 w-5 text-yellow-500 mb-1" />
                <span className="font-medium">Documents</span>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="h-5 w-5 text-gray-300 mb-1" />
                <span className="font-medium text-muted-foreground">
                  Banking
                </span>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="h-5 w-5 text-gray-300 mb-1" />
                <span className="font-medium text-muted-foreground">
                  Payroll
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="professional">Offer Details</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="banking">Banking</TabsTrigger>
          <TabsTrigger value="preferences">Payroll</TabsTrigger>
        </TabsList>

        <TabsContent value="personal">
          <PersonalInfoForm />
        </TabsContent>

        <TabsContent value="professional">
          <ProfessionalInfoForm />
        </TabsContent>

        <TabsContent value="documents">
          <DocumentsForm />
        </TabsContent>

        <TabsContent value="banking">
          <BankingInfoForm />
        </TabsContent>

        <TabsContent value="preferences">
          <PreferencesForm />
        </TabsContent>
      </Tabs>

      <div className="flex justify-between">
        {prevTab ? (
          <Button variant="outline" onClick={() => setActiveTab(prevTab)}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
        ) : (
          <div></div>
        )}

        {nextTab ? (
          <Button onClick={() => setActiveTab(nextTab)}>
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button>
            Finish Onboarding
            <CheckCircle className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

function PersonalInfoForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Information</CardTitle>
        <CardDescription>Enter your basic personal data</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="first-name"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Name
            </label>
            <input
              id="first-name"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Enter your name"
              defaultValue="Juan"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="last-name"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Last Name
            </label>
            <input
              id="last-name"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Enter your last name"
              defaultValue="Pérez García"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="your@example.com"
              defaultValue="juan.perez@example.com"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="phone"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="+34 XXX XXX XXX"
              defaultValue="+34 612 345 678"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="birth-date"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Birth Date
            </label>
            <input
              id="birth-date"
              type="date"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              defaultValue="1990-01-15"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="nationality"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Nationality
            </label>
            <select
              id="nationality"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              defaultValue="ES"
            >
              <option value="ES">Spanish</option>
              <option value="MX">Mexican</option>
              <option value="AR">Argentine</option>
              <option value="CO">Colombian</option>
              <option value="PE">Peruvian</option>
              <option value="CL">Chilean</option>
              <option value="OT">Other</option>
            </select>
          </div>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="address"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Address
          </label>
          <input
            id="address"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Street, number, postal code, city"
            defaultValue="Main Street 123, 28001, Madrid"
          />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  );
}

function ProfessionalInfoForm() {
  const [form, setForm] = useState({
    compensationType: "",
    salaryAmount: "",
    hasBonus: "",
    bonusType: "",
    reportsTo: "",
    targetStartDate: "",
    remote: "",
    equipment: "",
    laptopOption: "",
    docking: "",
    monitors: "",
    monitorCount: "",
    phone: "",
    shippingAddress: "",
    equipmentNotes: "",
    customTitle: "",
    customTitleDescription: "",
    overrideType: "",
    branch: "",
    companyName: "",
    federalTaxStatus: "",
    assignedHRId: "",
    itServices: [] as string[],
    equipmentRequested: [] as string[],
  });

  const [availableServices, setAvailableServices] = useState<
    { value: string; label: string }[]
  >([]);
  const [availableEquipment, setAvailableEquipment] = useState<
    { value: string; label: string }[]
  >([]);

  const handleChange = (name: string, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = ([selectedDate]: Date[]) => {
    const formattedDate = selectedDate
      ? selectedDate.toISOString().split("T")[0]
      : "";
    setForm((prev) => ({ ...prev, targetStartDate: formattedDate }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  };

  const isSalary = form.compensationType === "Salary and Bonus";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Offer Details</CardTitle>
        <CardDescription>
          Enter your professional experience and skills
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="education"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Education
          </label>
          <select
            id="education"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            defaultValue="bachelor"
          >
            <option value="high-school">High School</option>
            <option value="technical">Professional Training</option>
            <option value="bachelor">Bachelor</option>
            <option value="master">Master</option>
            <option value="phd">PhD</option>
          </select>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="degree"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Title
          </label>
          <input
            id="degree"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="E.g. Engineering Information Technology"
            defaultValue="Engineering Information Technology"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="years-experience"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Years of Experience
            </label>
            <input
              id="years-experience"
              type="number"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              min="0"
              defaultValue="5"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="previous-company"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Previous Company
            </label>
            <input
              id="previous-company"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Name of the company"
              defaultValue="Technology Advancement S.L."
            />
          </div>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="skills"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Skills
          </label>
          <textarea
            id="skills"
            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Enumerate your main skills"
            defaultValue="Web development, JavaScript, React, Node.js, Project management, Work in team"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="position"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Desired Position
          </label>
          <input
            id="position"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="E.g. Frontend Senior Developer"
            defaultValue="Developer Full Stack"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="work-modality"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Preferred Work Modality
          </label>
          <select
            id="work-modality"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="office">Office (Office)</option>
            <option value="remote">Remote (Telework)</option>
            <option value="hybrid">Hybrid (Mixed)</option>
          </select>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="schedule"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Preferred Schedule
          </label>
          <select
            id="schedule"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="standard">Standard (9:00 - 18:00)</option>
            <option value="flexible">Flexible (9:00 - 18:00)</option>
            <option value="morning">Mornings (8:00 - 15:00)</option>
            <option value="afternoon">Afternoons (14:00 - 21:00)</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Preferred Work Days
          </label>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(
              (day) => (
                <div key={day} className="flex items-center space-x-2">
                  <input
                    id={`day-${day}`}
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    defaultChecked
                  />
                  <label
                    htmlFor={`day-${day}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {day}
                  </label>
                </div>
              )
            )}
          </div>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="vacation-preference"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Preferred Vacation
          </label>
          <select
            id="vacation-preference"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="summer">Summer (July - August)</option>
            <option value="winter">Winter (December - January)</option>
            <option value="spring">Spring (March - April)</option>
            <option value="autumn">Autumn (September - October)</option>
            <option value="distributed">Distributed during the year</option>
          </select>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="equipment-needs"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Equipment Needs
          </label>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center space-x-2">
              <input
                id="laptop"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                defaultChecked
              />
              <label
                htmlFor="laptop"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Laptop
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                id="monitor"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                defaultChecked
              />
              <label
                htmlFor="monitor"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Monitor External
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                id="keyboard"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="additional-comments"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Additional Comments
          </label>
          <textarea
            id="additional-comments"
            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Any additional information you want to share"
          />
        </div>
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl font-semibold">Offer Details Form</h2>

          <hr className="my-4 border-gray-300" />
          <h3 className="text-lg font-bold text-gray-700">Compensation</h3>
          <Label>Compensation Type</Label>
          {/* <Select
                placeholder="Select Compensation Type"
                options={[
                  { value: "Salary and Bonus", label: "Salary and Bonus" },
                  { value: "Commission Only (W2)", label: "Commission Only (W2)" },
                  { value: "Commission Only (1099)", label: "Commission Only (1099)" }
                ]}
                onChange={(value) => handleChange("compensationType", value)}
              /> */}
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Theme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Salary and Bonus">Salary and Bonus</SelectItem>
              <SelectItem value="Commission Only (W2)">
                Commission Only (W2)
              </SelectItem>
              <SelectItem value="Commission Only (1099)">
                Commission Only (1099)
              </SelectItem>
            </SelectContent>
          </Select>
          {isSalary && (
            <>
              <Label>Monthly Salary</Label>
              <Input
                placeholder="Monthly Salary"
                value={form.salaryAmount}
                onChange={(e) => handleChange("salaryAmount", e.target.value)}
                required
              />

              <Label>Bonus or Override?</Label>
              {/* <Select
                placeholder="Bonus or Override?"
                options={[
                  { value: "Yes", label: "Yes" },
                  { value: "No", label: "No" },
                ]}
                onChange={(value) => handleChange("hasBonus", value)}
              /> */}
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Yes">Yes</SelectItem>
                  <SelectItem value="No">No</SelectItem>
                </SelectContent>
              </Select>

              {form.hasBonus === "Yes" && (
                <>
                  <Label>Bonus Type</Label>
                  {/* <Select
                    placeholder="Bonus Type"
                    options={[
                      { value: "Tiered Bonus", label: "Tiered Bonus" },
                      { value: "Per file Bonus", label: "Per file Bonus" },
                      {
                        value: "Override on Another Employee",
                        label: "Override on Another Employee",
                      },
                    ]}
                    onChange={(value) => handleChange("bonusType", value)}
                  /> */}
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Theme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Tiered Bonus">Tiered Bonus</SelectItem>
                      <SelectItem value="Per file Bonus">
                        Per file Bonus
                      </SelectItem>
                      <SelectItem value="Override on Another Employee">
                        Override on Another Employee
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </>
              )}
            </>
          )}

          <hr className="my-4 border-gray-300" />
          <h3 className="text-lg font-bold text-gray-700">Logistics</h3>
          <Label>Reports To</Label>
          <Input
            placeholder="Hiring Manager Name"
            value={form.reportsTo}
            onChange={(e) => handleChange("reportsTo", e.target.value)}
          />

          {/* <DatePicker
            id="targetStartDate"
            label="Target Start Date"
            placeholder="YYYY-MM-DD"
            onChange={handleDateChange}
          /> */}

          <Label>Remote Employee?</Label>
          {/* <Select
            placeholder="Remote Employee?"
            options={[
              { value: "Yes", label: "Yes" },
              { value: "No", label: "No" },
            ]}
            onChange={(value) => handleChange("remote", value)}
          /> */}
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Theme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Yes">Yes</SelectItem>
              <SelectItem value="No">No</SelectItem>
            </SelectContent>
          </Select>

          <Label>Shipping Address</Label>
          {/* <Select
            placeholder="Shipping Address"
            options={[
              { value: "Home", label: "Employee's Home Address" },
              { value: "Corporate", label: "Corporate Office" },
              { value: "Branch", label: "Branch Office" },
            ]}
            onChange={(value) => handleChange("shippingAddress", value)}
          /> */}
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Theme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Home">Home</SelectItem>
              <SelectItem value="Corporate">Corporate</SelectItem>
              <SelectItem value="Branch">Branch</SelectItem>
            </SelectContent>
          </Select>

          <hr className="my-4 border-gray-300" />
          <h3 className="text-lg font-bold text-gray-700">Other Information</h3>
          <Label>Custom Title?</Label>
          {/* <Select
            placeholder="Custom Title"
            options={[
              { value: "Yes", label: "Yes" },
              { value: "No", label: "No" },
            ]}
            onChange={(value) => handleChange("customTitle", value)}
          /> */}
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Theme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Yes">Yes</SelectItem>
              <SelectItem value="No">No</SelectItem>
            </SelectContent>
          </Select>

          {form.customTitle === "Yes" && (
            <>
              <Label>Enter Custom Title</Label>
              <Input
                placeholder="Enter Custom Title"
                value={form.customTitleDescription}
                onChange={(e) =>
                  handleChange("customTitleDescription", e.target.value)
                }
              />
            </>
          )}

          <Label>Branch (optional)</Label>
          <Input
            placeholder="Branch"
            value={form.branch}
            onChange={(e) => handleChange("branch", e.target.value)}
          />

          <Label>Company Name (optional)</Label>
          <Input
            placeholder="Company Name"
            value={form.companyName}
            onChange={(e) => handleChange("companyName", e.target.value)}
          />

          <Label>Federal Tax Status</Label>
          {/* <Select
            placeholder="Select Federal Tax Status"
            options={[
              { value: "W-2", label: "W-2" },
              { value: "1099", label: "1099" },
            ]}
            onChange={(value) => handleChange("federalTaxStatus", value)}
          /> */}
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Theme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="W-2">W-2</SelectItem>
              <SelectItem value="1099">1099</SelectItem>
            </SelectContent>
          </Select>

          <hr className="my-4 border-gray-300" />
          <h3 className="text-lg font-bold text-gray-700">
            IT Services Access
          </h3>
          {availableServices.map((service) => (
            <div key={service.value} className="flex items-center">
              <input
                type="checkbox"
                id={service.value}
                checked={form.itServices.includes(service.value)}
                onChange={(e) => {
                  const updated = e.target.checked
                    ? [...form.itServices, service.value]
                    : form.itServices.filter((id) => id !== service.value);
                  handleChange("itServices", updated);
                }}
                className="mr-2"
                disabled
              />
              <label htmlFor={service.value}>{service.label}</label>
            </div>
          ))}

          <hr className="my-4 border-gray-300" />
          <h3 className="text-lg font-bold text-gray-700">
            Requested Equipment
          </h3>
          {availableEquipment.map((eq) => (
            <div key={eq.value} className="flex items-center">
              <input
                type="checkbox"
                id={eq.value}
                checked={form.equipmentRequested.includes(eq.value)}
                onChange={(e) => {
                  const updated = e.target.checked
                    ? [...form.equipmentRequested, eq.value]
                    : form.equipmentRequested.filter((id) => id !== eq.value);
                  handleChange("equipmentRequested", updated);
                }}
                className="mr-2"
                disabled
              />
              <label htmlFor={eq.value}>{eq.label}</label>
            </div>
          ))}

          <Button type="submit" disabled>
            Save Offer Details
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  );
}

function DocumentsForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Legal Documents</CardTitle>
        <CardDescription>
          Upload the necessary documents for your contract
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="id-document"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Identity Document (DNI/NIE/Passport)
            </label>
            <span className="text-sm text-red-500">* Required</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              id="id-document"
              type="file"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              accept=".pdf,.jpg,.jpeg,.png"
            />
            <Button variant="outline" size="sm">
              Upload
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Formats accepted: PDF, JPG, PNG. Maximum size: 5MB
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="work-permit"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Work Permit (if applicable)
            </label>
            <span className="text-sm text-yellow-500">Optional</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              id="work-permit"
              type="file"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              accept=".pdf,.jpg,.jpeg,.png"
            />
            <Button variant="outline" size="sm">
              Upload
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Formats accepted: PDF, JPG, PNG. Maximum size: 5MB
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="cv-document"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Currículum Vitae
            </label>
            <span className="text-sm text-red-500">* Required</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              id="cv-document"
              type="file"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              accept=".pdf,.doc,.docx"
            />
            <Button variant="outline" size="sm">
              Upload
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Formats accepted: PDF, DOC, DOCX. Maximum size: 5MB
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="academic-title"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Academic Title
            </label>
            <span className="text-sm text-red-500">* Required</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              id="academic-title"
              type="file"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              accept=".pdf,.jpg,.jpeg,.png"
            />
            <Button variant="outline" size="sm">
              Upload
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Formats accepted: PDF, JPG, PNG. Maximum size: 5MB
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="other-documents"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Other Documents
            </label>
            <span className="text-sm text-yellow-500">Optional</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              id="other-documents"
              type="file"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              multiple
            />
            <Button variant="outline" size="sm">
              Upload
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Formats accepted: PDF, JPG, PNG, DOC, DOCX. Maximum size: 10MB
          </p>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  );
}

function BankingInfoForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Banking Information</CardTitle>
        <CardDescription>Enter your banking data for payment</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="bank-name"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Bank Name
          </label>
          <input
            id="bank-name"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Ej. Banco Santander"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="account-holder"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Account Holder
          </label>
          <input
            id="account-holder"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Full Name of the Account Holder"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="iban"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            IBAN
          </label>
          <input
            id="iban"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="ES91 2100 0418 4502 0005 1332"
          />
          <p className="text-xs text-muted-foreground">
            Format: ES followed by 22 digits
          </p>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="swift-bic"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            SWIFT/BIC (optional)
          </label>
          <input
            id="swift-bic"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Ej. BSCHESMMXXX"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <input
              id="terms"
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label
              htmlFor="terms"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Confirm that the banking data provided are correct and authorize
              the company to make the corresponding payments on this account.
            </label>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  );
}

function PreferencesForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payroll</CardTitle>
        <CardDescription>..</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4"></CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Save and Finish</Button>
      </CardFooter>
    </Card>
  );
}
