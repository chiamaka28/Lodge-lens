import {
  Bell,
  Briefcase,
  CirclePlus,
  // GraduationCap,
  Home,
  Map,
  Star,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  title: string;
  to: string;
  icon: LucideIcon;
  exact?: boolean; // match the path exactly (for the home item)
}

export const SIDEBAR_CONFIG = {
  LODGE_OWNER: {
    subtitle: 'Lodge Owner',
    items: [
      { title: 'Dashboard', to: '/dashboard', icon: Home, exact: true },
      { title: 'My Listings', to: '/dashboard/listings', icon: Briefcase },
      { title: 'Add Lodge', to: '/dashboard/add-listings', icon: CirclePlus },
      // { title: 'Reviews', to: '/dashboard/reviews', icon: Star },
      { title: 'Notifications', to: '/dashboard/notifications', icon: Bell },
      { title: 'Profile', to: '/dashboard/profile', icon: User },
    ] satisfies NavItem[],
  },
  ADMIN: {
    subtitle: 'Admin Panel',
    items: [
      { title: 'Dashboard', to: '/admin', icon: Home, exact: true },
      { title: 'Lodge Listings', to: '/admin/lodges', icon: Briefcase },
      { title: 'Owners', to: '/admin/owners', icon: Users },
      // { title: 'Students', to: '/admin/students', icon: GraduationCap },
      { title: 'Reviews', to: '/admin/reviews', icon: Star },
      { title: 'Notifications', to: '/admin/notifications', icon: Bell },
      { title: 'Areas & Amenities', to: '/admin/areas', icon: Map },
      { title: 'Profile', to: '/admin/profile', icon: User },
    ] satisfies NavItem[],
  },
} as const;
