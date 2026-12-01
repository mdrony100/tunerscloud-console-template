export default [
  { label: "Overview", items: [
    { to: "/dashboard", label: "Dashboard", icon: "grid" },
    { to: "/reports", label: "Reports & analytics", icon: "chart" },
  ] },
  { label: "Suppliers", items: [
    { to: "/suppliers", label: "Suppliers", icon: "building" },
    { to: "/dealers", label: "Dealers", icon: "users" },
    { to: "/support", label: "Support & jobs", icon: "lifebuoy" },
    { to: "/tickets", label: "Support tickets", icon: "chat" },
  ] },
  { label: "Sites", items: [
    { to: "/domains", label: "Domains & sites", icon: "globe" },
  ] },
  { label: "Billing", items: [
    { to: "/plans", label: "Plans & pricing", icon: "tag" },
    { to: "/billing", label: "Subscriptions & billing", icon: "card" },
    { to: "/invoices", label: "Invoices", icon: "file" },
    { to: "/transactions", label: "Transactions", icon: "swap" },
    { to: "/coupons", label: "Coupons & promotions", icon: "gift" },
    { to: "/gateways", label: "Payment gateways", icon: "key" },
  ] },
  { label: "Platform", items: [
    { to: "/widgets", label: "Widgets", icon: "plug" },
    { to: "/vehicle-data", label: "Vehicle data", icon: "database" },
  ] },
  { label: "Messaging", items: [
    { to: "/email", label: "Email settings", icon: "mail" },
    { to: "/sms", label: "SMS & notifications", icon: "phone" },
    { to: "/announcements", label: "Announcements", icon: "megaphone" },
  ] },
  { label: "System", items: [
    { to: "/health", label: "Server & health", icon: "pulse" },
    { to: "/backups", label: "Backups & logs", icon: "shield" },
    { to: "/settings", label: "Settings & staff", icon: "settings" },
  ] },
];
