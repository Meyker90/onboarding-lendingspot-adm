"use client";

import AdminDashboard from "@/components/container/pages/admin-dashboard";
import CandidateDashboard from "@/components/container/pages/candidate-dashboard";
import UserDashboard from "@/components/container/pages/user-dashboard";
import { useUserStore } from "@/stores/user-store";
import { redirect } from "next/navigation";

export default function Home() {
  const { user } = useUserStore();
  if (!user) redirect("/login");

  return (
    <section>
      {user.role === "admin" && <AdminDashboard user={user} />}
      {user.role === "user" && <UserDashboard user={user} />}
      {user.role === "candidate" && <CandidateDashboard user={user} />}
    </section>
  );
}
