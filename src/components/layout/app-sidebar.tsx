'use client';
import * as React from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { LogOut } from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';
import { useAuthStore } from '@/stores/authStore';
import { SIDEBAR_CONFIG } from './sidebar-config';

const LINK_CLASS =
  'flex h-11 w-full items-center gap-2 rounded-md px-2 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white group-data-[collapsible=icon]:justify-center [&>svg]:size-4 [&>svg]:shrink-0 data-[active=true]:bg-white/15 data-[active=true]:font-semibold data-[active=true]:text-white data-[active=true]:shadow-[inset_3px_0_0_#f5c842]';

const ROLE_LABEL = {
  ADMIN: 'Platform Admin',
  LODGE_OWNER: 'Lodge Owner',
  STUDENT: 'Student',
} as const;

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  // Optional counts keyed by route, e.g. { '/admin/lodges': 3 }
  badges?: Record<string, number>;
}

export function AppSidebar({ badges = {}, ...props }: AppSidebarProps) {
  const user = useAuthStore((state) => state.user);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Only admins and lodge owners reach a layout that renders this sidebar.
  const config = user?.role === 'ADMIN' ? SIDEBAR_CONFIG.ADMIN : SIDEBAR_CONFIG.LODGE_OWNER;

  const initials = user
    ? `${user.firstname?.[0] ?? ''}${user.lastname?.[0] ?? ''}`.toUpperCase()
    : '';

  return (
    <Sidebar
      collapsible="icon"
      className="bg-primary [--sidebar-foreground:#ffffff] [--sidebar-border:rgba(255,255,255,0.1)]"
      {...props}
    >
      <SidebarHeader className="border-b border-white/10 p-0">
        <Link to="/" className="flex items-center gap-2 px-4 py-4">
          <span className="text-xl">🏠</span>
          <div className="group-data-[collapsible=icon]:hidden">
            <p className="text-lg font-bold leading-tight text-white">LodgeLens</p>
            <p className="text-xs text-white/60">{config.subtitle}</p>
          </div>
        </Link>

        {user && (
          <div className="flex items-center gap-3 border-t border-white/10 px-4 py-4">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                user.role === 'ADMIN' ? 'bg-[#e8604c] text-white' : 'bg-[#f5c842] text-[#054d3b]'
              }`}
            >
              {initials}
            </div>
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-sm font-semibold text-white">
                {user.firstname} {user.lastname}
              </p>
              <p className="text-xs text-white/60">{ROLE_LABEL[user.role]}</p>
            </div>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {config.items.map((item) => {
                const isActive = item.exact ? pathname === item.to : pathname.startsWith(item.to);
                const count = badges[item.to];

                return (
                  <SidebarMenuItem key={item.to}>
                    <Link
                      to={item.to}
                      data-active={isActive}
                      title={item.title}
                      className={LINK_CLASS}
                    >
                      <item.icon />
                      <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
                      {count ? (
                        <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e8604c] px-1.5 text-[10px] font-bold text-white group-data-[collapsible=icon]:hidden">
                          {count}
                        </span>
                      ) : null}
                    </Link>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-white/10">
        <SidebarMenu>
          <SidebarMenuItem>
            <Link to="/" title="Back to LodgeLens" className={LINK_CLASS}>
              <LogOut />
              <span className="group-data-[collapsible=icon]:hidden">Back to LodgeLens</span>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
