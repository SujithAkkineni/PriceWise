'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Film,
  Hotel,
  Plane,
  Briefcase,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { href: '/movies', label: 'Movies', icon: Film },
  { href: '/hotels', label: 'Hotels', icon: Hotel },
  { href: '/travel', label: 'Travel', icon: Plane },
  { href: '/services', label: 'Services', icon: Briefcase },
  {
    href: '/recommendations',
    label: 'For You',
    icon: Sparkles,
  },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith(item.href)}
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