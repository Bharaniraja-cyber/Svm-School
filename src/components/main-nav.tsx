"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Calendar,
  Sparkles,
  Users,
  BookOpen,
  Image,
  MessageSquare,
  GraduationCap,
  Newspaper,
} from "lucide-react";
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/calendar", label: "Calendar", icon: Calendar },
  { href: "/summarizer", label: "AI Summarizer", icon: Sparkles },
  { href: "/directory", label: "Staff Directory", icon: Users },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/gallery", label: "Gallery", icon: Image },
  { href: "/forums", label: "Forums", icon: MessageSquare },
  { href: "/grades", label: "Grades", icon: GraduationCap },
  { href: "/news", label: "News", icon: Newspaper },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={item.label}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
