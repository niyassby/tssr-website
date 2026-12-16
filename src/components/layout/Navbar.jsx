"use client";

import * as React from "react";
import Link from "next/link";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import NavLink from "./NavLink";
import { homeLinks, navlinks } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils";

// Seven top-level items: on 1024–1279px screens use less padding so the menu fits next to the logo.
const tight = "max-xl:px-1.5";

export function Navbar() {
  return (
    <NavigationMenu className="max-lg:hidden" viewport={false} aria-label="Main navigation">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className={cn("bg-transparent", tight)}>Home</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[220px] gap-4">
              <li>
                {homeLinks.map((Links, i) => (
                  <NavigationMenuLink key={i} asChild>
                    <Link href={Links.link} className="cursor-pointer">
                      <div className="font-medium">{Links.name}</div>
                    </Link>
                  </NavigationMenuLink>
                ))}
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), tight)}>
            <Link href="/about" className="cursor-pointer">
              About Us
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {navlinks.map((item, index) => (
          <NavigationMenuItem key={index}>
            <NavigationMenuTrigger className={cn("bg-transparent", tight)}>{item.title}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[220px] gap-4">
                <li className={"NavLink"}>
                  {item.items.map((Links, i) => {
                    if (Links.open) {
                      return (
                        <NavigationMenuLink key={i} asChild>
                          <a href={Links.link} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
                            <div className="font-medium">{Links.name}</div>
                          </a>
                        </NavigationMenuLink>
                      );
                    }
                    return (
                      <NavigationMenuLink key={i} asChild>
                        <NavLink href={Links.link} className="cursor-pointer">
                          <div className="font-medium">{Links.name}</div>
                        </NavLink>
                      </NavigationMenuLink>
                    );
                  })}
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), tight)}>
            <Link href="/contact" className="cursor-pointer">
              Contact Us
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
