import {
  BarChart3,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";

export const adminMenuItems = [
  { id: "dashboard", label: "Overview", href: "/admin", icon: LayoutDashboard },
  { id: "products", label: "Inventory", href: "/admin/products", icon: Package },
  { id: "orders", label: "Logistics", href: "/admin/orders", icon: ShoppingCart },
  { id: "customers", label: "Audience", href: "/admin/customers", icon: Users },
  { id: "reports", label: "Intelligence", href: "/admin/reports", icon: BarChart3 },
  { id: "settings", label: "Engine", href: "/admin/settings", icon: Settings },
] as const;
