"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Building2, FileText } from "lucide-react"; // icons

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/companies", label: "Companies", icon: Building2 },
    { href: "/posts", label: "Posts", icon: FileText },
  ];

  return (
    <div className="w-16 sm:w-56 md:w-64  bg-gray-800 text-white h-screen fixed p-4 flex flex-col">
      <nav className="space-y-2 flex-1">
        {links.map(({ href, label, icon: Icon }) => {
          const isActive =
            pathname === href || (href !== "/" && pathname.startsWith(href));

          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 p-2 rounded 
                ${isActive ? "bg-gray-700 font-semibold" : "hover:bg-gray-700"}
              `}
            >
              <Icon className="h-5 w-5" />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
