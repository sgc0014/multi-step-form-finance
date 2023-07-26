import Link from "next/link";

import { cn } from "@/lib/utils";

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const sidebarNavItems = [
    {
      title: "News",
      href: "/dashboard/news",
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
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      {sidebarNavItems.map((el) => (
        <Link
          href={el.href}
          className="text-sm font-medium transition-colors hover:text-primary"
          key={el?.title}
        >
          {el?.title}
        </Link>
      ))}
    </nav>
  );
}
