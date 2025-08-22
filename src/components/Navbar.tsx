'use client';
import { cn } from '@/utils/lib/utils';
import React, { useState } from 'react'
import { HoveredLink, Menu, MenuItem } from './ui/navbar-menu';
import Link from 'next/link';

export default function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div
      className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
    >
      <Menu setActive={setActive}>
        <Link href={"/"}>
          <MenuItem setActive={setActive} item={"Home"} active={active}>
          </MenuItem>
        </Link>

        <MenuItem setActive={setActive} item={"All Courses"} active={active} >
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/courses">ALL Course</HoveredLink>
            <HoveredLink href="/courses">Basic Music Theory</HoveredLink>
            <HoveredLink href="/courses">Advance Compostion</HoveredLink>
            <HoveredLink href="/courses">Songs Writing</HoveredLink>
            <HoveredLink href="/courses">Music Production</HoveredLink>
          </div>
        </MenuItem>

        <Link href={"/contactUs"}>
          <MenuItem setActive={setActive} item={"Contact Us"} active={active}>
          </MenuItem>
        </Link>
      </Menu>
    </div>
  )
}
