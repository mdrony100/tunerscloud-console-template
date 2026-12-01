import Dashboard from "./pages/Dashboard.vue";
import TablePage from "./pages/TablePage.vue";
import PanelPage from "./pages/PanelPage.vue";
import TicketForm from "./pages/TicketForm.vue";
import TicketView from "./pages/TicketView.vue";
import Plans from "./pages/Plans.vue";
import Settings from "./pages/Settings.vue";

export default [
  { path: "/", redirect: "/dashboard" },
  { path: "/dashboard", component: Dashboard, meta: { title: "Dashboard", kicker: "Overview" } },
  { path: "/suppliers", component: TablePage, props: { page: "suppliers" }, meta: { title: "Suppliers", kicker: "Tenants" } },
  { path: "/dealers", component: TablePage, props: { page: "dealers" }, meta: { title: "Dealers", kicker: "Tenants" } },
  { path: "/domains", component: TablePage, props: { page: "domains" }, meta: { title: "Domains & sites", kicker: "Sites" } },
  { path: "/plans", component: Plans, meta: { title: "Plans & pricing", kicker: "Revenue" } },
  { path: "/billing", component: TablePage, props: { page: "billing" }, meta: { title: "Subscriptions & billing", kicker: "Revenue" } },
  { path: "/widgets", component: TablePage, props: { page: "widgets" }, meta: { title: "Widgets", kicker: "Platform" } },
  { path: "/vehicle-data", component: TablePage, props: { page: "vehicleData" }, meta: { title: "Vehicle data", kicker: "Platform" } },
  { path: "/support", component: TablePage, props: { page: "support" }, meta: { title: "Support & jobs", kicker: "Operations" } },

  { path: "/invoices", component: TablePage, props: { page: "invoices" }, meta: { title: "Invoices", kicker: "Billing" } },
  { path: "/transactions", component: TablePage, props: { page: "transactions" }, meta: { title: "Transactions", kicker: "Billing" } },
  { path: "/coupons", component: TablePage, props: { page: "coupons" }, meta: { title: "Coupons & promotions", kicker: "Billing" } },
  { path: "/announcements", component: TablePage, props: { page: "announcements" }, meta: { title: "Announcements", kicker: "Messaging" } },
  { path: "/backups", component: TablePage, props: { page: "backups" }, meta: { title: "Backups & logs", kicker: "System" } },
  { path: "/tickets/new", component: TicketForm, meta: { title: "New ticket", kicker: "Suppliers" } },
  { path: "/tickets/:id/edit", component: TicketForm, meta: { title: "Edit ticket", kicker: "Suppliers" } },
  { path: "/tickets/:id", component: TicketView, meta: { title: "Ticket", kicker: "Suppliers" } },
  { path: "/tickets", component: TablePage, props: { page: "tickets" }, meta: { title: "Support tickets", kicker: "Suppliers" } },
  { path: "/gateways", component: PanelPage, props: { page: "gateways" }, meta: { title: "Payment gateways", kicker: "Billing" } },
  { path: "/email", component: PanelPage, props: { page: "email" }, meta: { title: "Email settings", kicker: "Messaging" } },
  { path: "/sms", component: PanelPage, props: { page: "sms" }, meta: { title: "SMS & notifications", kicker: "Messaging" } },
  { path: "/health", component: PanelPage, props: { page: "health" }, meta: { title: "Server & health", kicker: "System" } },
  { path: "/reports", component: PanelPage, props: { page: "reports" }, meta: { title: "Reports & analytics", kicker: "Overview" } },
  { path: "/settings", component: Settings, meta: { title: "Settings & staff", kicker: "Operations" } },
  { path: "/leads", component: TablePage, props: { page: "leads" }, meta: { title: "Leads & sign-ups", kicker: "Growth" } },
  { path: "/onboarding", component: TablePage, props: { page: "onboarding" }, meta: { title: "Onboarding", kicker: "Growth" } },
  { path: "/catalogue", component: TablePage, props: { page: "catalogue" }, meta: { title: "File services catalogue", kicker: "Platform" } },
  { path: "/wallets", component: TablePage, props: { page: "wallets" }, meta: { title: "Credits & wallets", kicker: "Billing" } },
  { path: "/security", component: PanelPage, props: { page: "security" }, meta: { title: "Security", kicker: "System" } },
  { path: "/integrations", component: PanelPage, props: { page: "integrations" }, meta: { title: "API & integrations", kicker: "Platform" } },
  { path: "/legal", component: TablePage, props: { page: "legal" }, meta: { title: "Legal & pages", kicker: "System" } },
  { path: "/localisation", component: TablePage, props: { page: "localisation" }, meta: { title: "Languages & currencies", kicker: "System" } },
  { path: "/flags", component: TablePage, props: { page: "flags" }, meta: { title: "Feature flags", kicker: "Platform" } },
  { path: "/roadmap", component: TablePage, props: { page: "roadmap" }, meta: { title: "Changelog & roadmap", kicker: "Growth" } },
];
