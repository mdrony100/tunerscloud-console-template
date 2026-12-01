export default [
  {
    label: "Overview",
    items: [{ to: "/dashboard", label: "Dashboard", icon: "grid" }],
  },
  {
    label: "Tenants",
    items: [
      { to: "/suppliers", label: "Suppliers", icon: "building" },
      { to: "/dealers", label: "Dealers", icon: "users" },
    ],
  },
  {
    label: "Sites",
    items: [{ to: "/domains", label: "Domains & sites", icon: "globe" }],
  },
  {
    label: "Revenue",
    items: [
      { to: "/plans", label: "Plans & pricing", icon: "tag" },
      { to: "/billing", label: "Subscriptions & billing", icon: "card" },
    ],
  },
  {
    label: "Platform",
    items: [
      { to: "/widgets", label: "Widgets", icon: "plug" },
      { to: "/vehicle-data", label: "Vehicle data", icon: "database" },
    ],
  },
  {
    label: "Operations",
    items: [
      { to: "/support", label: "Support & jobs", icon: "lifebuoy" },
      { to: "/settings", label: "Settings & staff", icon: "settings" },
    ],
  },
];
