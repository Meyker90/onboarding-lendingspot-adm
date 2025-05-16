"use client";

import AdminOnboarding from "@/components/container/pages/admin-onboarding";
import CandidateOnboarding from "@/components/container/pages/candidate-onboarding";
import { useUserStore } from "@/stores/user-store";
import { redirect } from "next/navigation";
import React from "react";

function OnboardingPage() {
  const { user } = useUserStore();
  if (!user) redirect("/login");
  return (
    <section>
      {user.role === "admin" && <AdminOnboarding />}
      {user.role === "candidate" && <CandidateOnboarding />}
    </section>
  );
}

export default OnboardingPage;
