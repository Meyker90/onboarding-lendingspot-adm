"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import SidebarLink from "../ui/custom/sidebar-link";
import { LogOut, Settings } from "lucide-react";
import { routes } from "@/lib/routes";
import { useUserStore } from "@/stores/user-store";
import { redirect } from "next/navigation";

export function Sidebar() {

  const { user } = useUserStore();
  if (!user) redirect("/login");
  const role = user?.type;

  const pathname = usePathname();
  const sidebarLinks = routes[role];

  

  return (
    <div className="bg-background border-r h-screen p-4">
      <div className="flex items-center gap-2 mt-4 mb-8">
        <Image src="/text-logo.png" alt="Logo" width={200} height={150} />
      </div>
      <nav className="space-y-2">
        {sidebarLinks.map((link) => (
          <SidebarLink
            key={link.href}
            href={link.href}
            icon={link.icon}
            text={link.text}
            active={pathname === link.href}
          />
        ))}
        <div className="absolute bottom-4 w-[217px]">
          <SidebarLink href="/settings" icon={Settings} text="Settings" />
          <SidebarLink href="/login" icon={LogOut} text="Log out" />
        </div>
      </nav>
    </div>
  );
}
