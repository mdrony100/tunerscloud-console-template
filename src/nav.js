export default [
  { label: "Overview", items: [
    { to: "/dashboard", label: "Dashboard", icon: "grid" },
    { to: "/reports", label: "Reports & Analytics", icon: "chart" },
  ] },
  { label: "Growth", items: [
    { to: "/leads", label: "Leads & Onboarding", icon: "pulse" },
  ] },
  { label: "Suppliers", items: [
    { to: "/suppliers", label: "Suppliers", icon: "building" },
    { to: "/dealers", label: "Dealers", icon: "users" },
    { to: "/support", label: "Support & Jobs", icon: "chat" },
    { to: "/domains", label: "Domains & Sites", icon: "globe" },
  ] },
  { label: "Billing", items: [
    { to: "/plans", label: "Plans & Pricing", icon: "tag" },
    { to: "/billing", label: "Subscriptions & Billing", icon: "card" },
    { to: "/invoices", label: "Invoices", icon: "file" },
    { to: "/gateways", label: "Payment Gateways", icon: "plug" },
    { to: "/transactions", label: "Transactions", icon: "swap" },
    { to: "/coupons", label: "Coupons & Promotions", icon: "gift" },
    { to: "/wallets", label: "Credits & Wallets", icon: "card" },
  ] },
  { label: "Platform", items: [
    { to: "/widgets", label: "Widgets", icon: "plug" },
    { to: "/vehicle-data", label: "Vehicle Data", icon: "database" },
    { to: "/catalogue", label: "File Services", icon: "tag" },
    { to: "/integrations", label: "API & Integrations", icon: "key" },
    { to: "/flags", label: "Feature Flags", icon: "bolt" },
  ] },
  { label: "Messaging", items: [
    { to: "/email", label: "Email Settings", icon: "mail" },
    { to: "/sms", label: "SMS & Notifications", icon: "phone" },
    { to: "/announcements", label: "Announcements", icon: "megaphone" },
  ] },
  { label: "System", items: [
    { to: "/health", label: "Server & Health", icon: "pulse" },
    { to: "/backups", label: "Backups & Logs", icon: "shield" },
    { to: "/security", label: "Security", icon: "shield" },
    { to: "/localisation", label: "Languages & Currencies", icon: "globe" },
    { to: "/legal", label: "Legal & Pages", icon: "file" },
    { to: "/settings", label: "Settings & Staff", icon: "settings" },
  ] },
];
