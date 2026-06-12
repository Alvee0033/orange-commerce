import {
  BarChart3,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Users,
  Tag,
  MessageSquare,
  UserCheck,
} from "lucide-react";

export const adminMenuItems = [
  { id: "dashboard", label: "Overview", href: "/admin", icon: LayoutDashboard },
  { id: "products", label: "Products", href: "/admin/products", icon: Package },
  { id: "orders", label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { id: "customers", label: "Customers", href: "/admin/customers", icon: Users },
  { id: "discounts", label: "Discounts", href: "/admin/discounts", icon: Tag },
  { id: "reviews", label: "Reviews", href: "/admin/reviews", icon: MessageSquare },
  { id: "staff", label: "Staff Members", href: "/admin/staff", icon: UserCheck },
  { id: "reports", label: "Analytics", href: "/admin/reports", icon: BarChart3 },
  { id: "settings", label: "Settings", href: "/admin/settings", icon: Settings },
] as const;
