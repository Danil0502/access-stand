export interface GetSidebar {
  status: 'success' | 'false';
  data: SidebarGroup[];
}

export interface SidebarGroup {
  id: number;
  name: string;
  order_index: number;
  items: SidebarItem[];
}

export interface SidebarItem {
  id: number;
  name: string;
  href: string;
  icon?: string;
  order_index: number;
}
