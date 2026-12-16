"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

// Drop-in replacement for react-router's <NavLink>: adds the `active` class on the current route
// (styled by `.NavLink .active` in globals.css).
export default function NavLink({ href, className, children, ...props }) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/" && pathname?.startsWith(`${href}/`));
  return (
    <Link
      href={href}
      className={cn(className, isActive && "active")}
      aria-current={isActive ? "page" : undefined}
      {...props}
    >
      {children}
    </Link>
  );
}
