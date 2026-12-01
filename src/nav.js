export default [
  { label: "Overview", items: [
    { to: "/dashboard", label: "Dashboard", icon: "grid" },
    { to: "/reports", label: "Reports & analytics", icon: "chart" },
  ] },
  { label: "Growth", items: [
    { to: "/leads", label: "Leads & sign-ups", icon: "pulse" },
    { to: "/onboarding", label: "Onboarding", icon: "check" },
    { to: "/roadmap", label: "Changelog & roadmap", icon: "file" },
  ] },
  { label: "Suppliers", items: [
    { to: "/suppliers", label: "Suppliers", icon: "building" },
    { to: "/dealers", label: "Dealers", icon: "users" },
    { to: "/tickets", label: "Support tickets", icon: "chat" },
  ] },
  { label: "Sites", items: [
    { to: "/domains", label: "Domains & sites", icon: "globe" },
  ] },
  { label: "Billing", items: [
    { to: "/plans", label: "Plans & pricing", icon: "tag" },
    { to: "/billing", label: "Subscriptions & billing", icon: "card" },
    { to: "/invoices", label: "Invoices", icon: "file" },
    { to: "/gateways", label: "Payment gateways", icon: "plug" },
    { to: "/transactions", label: "Transactions", icon: "swap" },
    { to: "/coupons", label: "Coupons & promotions", icon: "gift" },
    { to: "/wallets", label: "Credits & wallets", icon: "card" },
  ] },
  { label: "Platform", items: [
    { to: "/widgets", label: "Widgets", icon: "plug" },
    { to: "/vehicle-data", label: "Vehicle data", icon: "database" },
    { to: "/vehicle-data/tree", label: "Makes & models", icon: "layers" },
    { to: "/catalogue", label: "File services", icon: "tag" },
    { to: "/integrations", label: "API & integrations", icon: "key" },
    { to: "/flags", label: "Feature flags", icon: "bolt" },
  ] },
  { label: "Messaging", items: [
    { to: "/email", label: "Email settings", icon: "mail" },
    { to: "/sms", label: "SMS & notifications", icon: "phone" },
    { to: "/announcements", label: "Announcements", icon: "megaphone" },
  ] },
  { label: "System", items: [
    { to: "/health", label: "Server & health", icon: "pulse" },
    { to: "/backups", label: "Backups & logs", icon: "shield" },
    { to: "/security", label: "Security", icon: "shield" },
    { to: "/localisation", label: "Languages & currencies", icon: "globe" },
    { to: "/legal", label: "Legal & pages", icon: "file" },
    { to: "/settings", label: "Settings & staff", icon: "settings" },
  ] },
];
