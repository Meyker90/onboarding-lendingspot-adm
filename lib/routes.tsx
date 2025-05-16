import {
  Home,
  Users,
  Building2,
  Mail,
  CheckCircle,
  FileText,
  User,
} from "lucide-react";

export const routes = {
  admin: [
    {
      href: "/",
      icon: Home,
      text: "Overview",
    },
    {
      href: "/onboarding",
      icon: FileText,
      text: "Onboarding",
    },
    {
      href: "/tasks",
      icon: CheckCircle,
      text: "Tasks",
    },
    {
      href: "/profile",
      icon: User,
      text: "Profile",
    },
  ],
  user: [
    {
      href: "/",
      icon: Home,
      text: "Resumen",
    },
    {
      href: "/tasks",
      icon: CheckCircle,
      text: "Tareas",
    },
  ],
  candidate: [
    {
      href: "/",
      icon: Home,
      text: "Resumen",
    },
    {
      href: "/tasks",
      icon: CheckCircle,
      text: "Tareas",
    },
  ],
};
