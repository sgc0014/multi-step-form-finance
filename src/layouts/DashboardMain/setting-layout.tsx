import React from "react";
import { Metadata } from "next";

import { Separator } from "@/components/ui/separator";
import { SidebarNav } from "@/layouts/DashboardMain/components/sidebar-nav";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Forms",
  description: "Advanced form example using react-hook-form and Zod.",
};

const sidebarNavItems = [
  {
    title: "News",
    href: "/dashboard/news",
  },
  {
    title: "Certificates",
    href: "/dashboard/certificates",
  },
  {
    title: "Career",
    href: "/dashboard/career",
  },
  {
    title: "Services",
    href: "/dashboard/services",
  },
  {
    title: "Account",
    href: "/dashboard/settings/account",
  },
  {
    title: "Appearance",
    href: "/dashboard/settings/appearance",
  },
  {
    title: "Notifications",
    href: "/dashboard/settings/notifications",
  },
  {
    title: "Display",
    href: "/dashboard/settings/display",
  },
];

interface MainLayoutProps {
  children: React.ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <>
      <div className="block space-y-6 p-10 pb-16">
        <div className="space-y-0.5">
          <h2 className="text-2xl font-bold tracking-tight">Saan Nepal</h2>
        </div>
        <Separator className="my-6" />
        <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
          <aside className="-mx-4 lg:w-1/5">
            <SidebarNav items={sidebarNavItems} />
          </aside>
          <div className="flex-1">{children}</div>
        </div>
      </div>
    </>
  );
}

export default MainLayout;
