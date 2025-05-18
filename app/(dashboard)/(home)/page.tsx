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
      {user.type === "admin" && <AdminDashboard user={user} />}
      {user.type === "user" && <UserDashboard user={user} />}
      {user.type === "candidate" && <CandidateDashboard user={user} />}
    </section>
  );
}
