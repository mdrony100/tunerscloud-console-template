import Dashboard from "./pages/Dashboard.vue";
import TablePage from "./pages/TablePage.vue";
import PanelPage from "./pages/PanelPage.vue";
import TicketForm from "./pages/TicketForm.vue";
import TicketView from "./pages/TicketView.vue";
import Plans from "./pages/Plans.vue";
import Settings from "./pages/Settings.vue";
import RecordForm from "./pages/RecordForm.vue";
import Gateways from "./pages/Gateways.vue";
import TransactionView from "./pages/TransactionView.vue";
import WalletView from "./pages/WalletView.vue";
import VehicleForm from "./pages/VehicleForm.vue";
import VehicleTree from "./pages/VehicleTree.vue";
import FlagForm from "./pages/FlagForm.vue";
import ServiceForm from "./pages/ServiceForm.vue";
import AnnouncementForm from "./pages/AnnouncementForm.vue";
import LocalisationForm from "./pages/LocalisationForm.vue";
import LegalForm from "./pages/LegalForm.vue";
import LegalView from "./pages/LegalView.vue";
import AnnouncementView from "./pages/AnnouncementView.vue";
import FlagView from "./pages/FlagView.vue";
import VehicleLevelForm from "./pages/VehicleLevelForm.vue";
import VehicleView from "./pages/VehicleView.vue";
import InvoiceView from "./pages/InvoiceView.vue";

export default [
  { path: "/", redirect: "/dashboard" },
  { path: "/suppliers/new", component: RecordForm, props: { page: "suppliers" }, meta: { title: "New suppliers", kicker: "Tenants" } },
  { path: "/suppliers/:id/edit", component: RecordForm, props: { page: "suppliers" }, meta: { title: "Edit suppliers", kicker: "Tenants" } },
  { path: "/dealers/new", component: RecordForm, props: { page: "dealers" }, meta: { title: "New dealers", kicker: "Tenants" } },
  { path: "/dealers/:id/edit", component: RecordForm, props: { page: "dealers" }, meta: { title: "Edit dealers", kicker: "Tenants" } },
  { path: "/leads/new", component: RecordForm, props: { page: "leads" }, meta: { title: "New leads & sign-ups", kicker: "Growth" } },
  { path: "/leads/:id/edit", component: RecordForm, props: { page: "leads" }, meta: { title: "Edit leads & sign-ups", kicker: "Growth" } },
  { path: "/onboarding/new", component: RecordForm, props: { page: "onboarding" }, meta: { title: "New onboarding", kicker: "Growth" } },
  { path: "/onboarding/:id/edit", component: RecordForm, props: { page: "onboarding" }, meta: { title: "Edit onboarding", kicker: "Growth" } },
  { path: "/changelog/new", component: RecordForm, props: { page: "changelog" }, meta: { title: "New changelog & roadmap", kicker: "Growth" } },
  { path: "/changelog/:id/edit", component: RecordForm, props: { page: "changelog" }, meta: { title: "Edit changelog & roadmap", kicker: "Growth" } },
  { path: "/dashboard", component: Dashboard, meta: { title: "Dashboard", kicker: "Overview" } },
  { path: "/suppliers", component: TablePage, props: { page: "suppliers" }, meta: { title: "Suppliers", kicker: "Tenants" } },
  { path: "/dealers", component: TablePage, props: { page: "dealers" }, meta: { title: "Dealers", kicker: "Tenants" } },
  { path: "/domains", component: TablePage, props: { page: "domains" }, meta: { title: "Domains & sites", kicker: "Sites" } },
  { path: "/plans", component: Plans, meta: { title: "Plans & pricing", kicker: "Revenue" } },
  { path: "/billing/subscriptions/new", component: RecordForm, props: { page: "subscriptions" }, meta: { title: "New subscription", kicker: "Revenue" } },
  { path: "/billing/subscriptions/:id/edit", component: RecordForm, props: { page: "subscriptions" }, meta: { title: "Edit subscription", kicker: "Revenue" } },
  { path: "/billing/coupons/new", component: RecordForm, props: { page: "coupons" }, meta: { title: "New coupon", kicker: "Revenue" } },
  { path: "/billing/coupons/:id/edit", component: RecordForm, props: { page: "coupons" }, meta: { title: "Edit coupon", kicker: "Revenue" } },
  { path: "/billing", component: TablePage, props: { page: "billing" }, meta: { title: "Subscriptions & billing", kicker: "Revenue" } },
  { path: "/widgets/new", component: RecordForm, props: { page: "widgets" }, meta: { title: "Issue widget key", kicker: "Platform" } },
  { path: "/widgets/:id/edit", component: RecordForm, props: { page: "widgets" }, meta: { title: "Widget key", kicker: "Platform" } },
  { path: "/widgets", component: TablePage, props: { page: "widgets" }, meta: { title: "Widgets", kicker: "Platform" } },
    { path: "/vehicle-data/tree", component: VehicleTree, meta: { title: "Makes & models", kicker: "Platform" } },
  { path: "/vehicle-data/makes/new", component: VehicleLevelForm, props: { level: "makes" }, meta: { title: "New make", kicker: "Platform" } },
  { path: "/vehicle-data/makes/:id/edit", component: VehicleLevelForm, props: { level: "makes" }, meta: { title: "Edit make", kicker: "Platform" } },
  { path: "/vehicle-data/models/new", component: VehicleLevelForm, props: { level: "models" }, meta: { title: "New model", kicker: "Platform" } },
  { path: "/vehicle-data/models/:id/edit", component: VehicleLevelForm, props: { level: "models" }, meta: { title: "Edit model", kicker: "Platform" } },
  { path: "/vehicle-data/years/new", component: VehicleLevelForm, props: { level: "years" }, meta: { title: "New year", kicker: "Platform" } },
  { path: "/vehicle-data/years/:id/edit", component: VehicleLevelForm, props: { level: "years" }, meta: { title: "Edit year", kicker: "Platform" } },
  { path: "/vehicle-data/engines/new", component: VehicleLevelForm, props: { level: "engines" }, meta: { title: "New engine", kicker: "Platform" } },
  { path: "/vehicle-data/engines/:id/edit", component: VehicleLevelForm, props: { level: "engines" }, meta: { title: "Edit engine", kicker: "Platform" } },
  { path: "/vehicle-data/new", component: VehicleForm, props: { page: "vehicles" }, meta: { title: "New make", kicker: "Platform" } },
  { path: "/vehicle-data/:id", component: VehicleView, meta: { title: "Vehicle data", kicker: "Platform" } },
  { path: "/vehicle-data/:id/edit", component: VehicleForm, props: { page: "vehicles" }, meta: { title: "Edit make", kicker: "Platform" } },
  { path: "/vehicle-data", component: TablePage, props: { page: "vehicleData" }, meta: { title: "Vehicle data", kicker: "Platform" } },
  { path: "/support", component: TablePage, props: { page: "support" }, meta: { title: "Support & jobs", kicker: "Operations" } },

  { path: "/invoices/new", component: RecordForm, props: { page: "invoices" }, meta: { title: "New invoice", kicker: "Billing" } },
  { path: "/invoices/:id/edit", component: RecordForm, props: { page: "invoices" }, meta: { title: "Edit invoice", kicker: "Billing" } },
  { path: "/invoices/:id", component: InvoiceView, meta: { title: "Invoice", kicker: "Billing" } },
  { path: "/invoices", component: TablePage, props: { page: "invoices" }, meta: { title: "Invoices", kicker: "Billing" } },
  { path: "/transactions/:ref", component: TransactionView, meta: { title: "Transaction", kicker: "Billing" } },
  { path: "/transactions", component: TablePage, props: { page: "transactions" }, meta: { title: "Transactions", kicker: "Billing" } },
  { path: "/coupons", component: TablePage, props: { page: "coupons" }, meta: { title: "Coupons & promotions", kicker: "Billing" } },
  { path: "/announcements/changelog/new", component: AnnouncementForm, props: { kind: "changelog" }, meta: { title: "New changelog entry", kicker: "Messaging" } },
  { path: "/announcements/changelog/:id", component: AnnouncementView, props: { kind: "changelog" }, meta: { title: "Changelog entry", kicker: "Messaging" } },
  { path: "/announcements/changelog/:id/edit", component: AnnouncementForm, props: { kind: "changelog" }, meta: { title: "Edit changelog entry", kicker: "Messaging" } },
  { path: "/announcements/new", component: AnnouncementForm, meta: { title: "New announcement", kicker: "Messaging" } },
  { path: "/announcements/:id", component: AnnouncementView, meta: { title: "Announcement", kicker: "Messaging" } },
  { path: "/announcements/:id/edit", component: AnnouncementForm, meta: { title: "Edit announcement", kicker: "Messaging" } },
  { path: "/announcements", component: TablePage, props: { page: "announcements" }, meta: { title: "Announcements", kicker: "Messaging" } },
  { path: "/backups", component: TablePage, props: { page: "backups" }, meta: { title: "Backups & logs", kicker: "System" } },
  { path: "/tickets/new", component: TicketForm, meta: { title: "New ticket", kicker: "Suppliers" } },
  { path: "/tickets/:id/edit", component: TicketForm, meta: { title: "Edit ticket", kicker: "Suppliers" } },
  { path: "/tickets/:id", component: TicketView, meta: { title: "Ticket", kicker: "Suppliers" } },
  { path: "/tickets", component: TablePage, props: { page: "tickets" }, meta: { title: "Support tickets", kicker: "Suppliers" } },
  { path: "/gateways", component: Gateways, meta: { title: "Payment gateways", kicker: "Billing" } },
  { path: "/email", component: PanelPage, props: { page: "email" }, meta: { title: "Email settings", kicker: "Messaging" } },
  { path: "/sms", component: PanelPage, props: { page: "sms" }, meta: { title: "SMS & notifications", kicker: "Messaging" } },
  { path: "/health", component: PanelPage, props: { page: "health" }, meta: { title: "Server & health", kicker: "System" } },
  { path: "/reports", component: PanelPage, props: { page: "reports" }, meta: { title: "Reports & analytics", kicker: "Overview" } },
  { path: "/settings", component: Settings, meta: { title: "Settings & staff", kicker: "Operations" } },
  { path: "/leads", component: TablePage, props: { page: "leads" }, meta: { title: "Leads & sign-ups", kicker: "Growth" } },
  { path: "/onboarding", component: TablePage, props: { page: "onboarding" }, meta: { title: "Onboarding", kicker: "Growth" } },
  { path: "/catalogue/services/new", component: ServiceForm, props: { kind: "service" }, meta: { title: "New service", kicker: "Platform" } },
  { path: "/catalogue/services/:id/edit", component: ServiceForm, props: { kind: "service" }, meta: { title: "Edit service", kicker: "Platform" } },
  { path: "/catalogue/packages/new", component: ServiceForm, props: { kind: "package" }, meta: { title: "New package", kicker: "Platform" } },
  { path: "/catalogue/packages/:id/edit", component: ServiceForm, props: { kind: "package" }, meta: { title: "Edit package", kicker: "Platform" } },
  { path: "/catalogue", component: TablePage, props: { page: "catalogue" }, meta: { title: "File services catalogue", kicker: "Platform" } },
  { path: "/wallets/:id", component: WalletView, meta: { title: "Wallet", kicker: "Billing" } },
  { path: "/wallets", component: TablePage, props: { page: "wallets" }, meta: { title: "Credits & wallets", kicker: "Billing" } },
  { path: "/security", component: PanelPage, props: { page: "security" }, meta: { title: "Security", kicker: "System" } },
  { path: "/integrations", component: PanelPage, props: { page: "integrations" }, meta: { title: "API & integrations", kicker: "Platform" } },
  { path: "/legal/policies/new", component: LegalForm, meta: { title: "New policy version", kicker: "System" } },
  { path: "/legal/policies/:id", component: LegalView, meta: { title: "Policy", kicker: "System" } },
  { path: "/legal/policies/:id/edit", component: LegalForm, meta: { title: "Edit policy", kicker: "System" } },
  { path: "/legal/gdpr/new", component: LegalForm, props: { kind: "gdpr" }, meta: { title: "New GDPR request", kicker: "System" } },
  { path: "/legal/gdpr/:id", component: LegalView, props: { kind: "gdpr" }, meta: { title: "GDPR request", kicker: "System" } },
  { path: "/legal/gdpr/:id/edit", component: LegalForm, props: { kind: "gdpr" }, meta: { title: "Edit GDPR request", kicker: "System" } },
  { path: "/legal", component: TablePage, props: { page: "legal" }, meta: { title: "Legal & pages", kicker: "System" } },
  { path: "/localisation/currency/:id/edit", component: LocalisationForm, props: { kind: "currency" }, meta: { title: "Edit currency", kicker: "System" } },
  { path: "/localisation/language/:id/edit", component: LocalisationForm, props: { kind: "language" }, meta: { title: "Edit language", kicker: "System" } },
  { path: "/localisation/tax/:id/edit", component: LocalisationForm, props: { kind: "tax" }, meta: { title: "Edit tax rule", kicker: "System" } },
  { path: "/localisation", component: TablePage, props: { page: "localisation" }, meta: { title: "Languages & currencies", kicker: "System" } },
  { path: "/flags/new", component: FlagForm, meta: { title: "New flag", kicker: "Platform" } },
  { path: "/flags/:id", component: FlagView, meta: { title: "Feature flag", kicker: "Platform" } },
  { path: "/flags/:id/edit", component: FlagForm, meta: { title: "Edit flag", kicker: "Platform" } },
  { path: "/flags", component: TablePage, props: { page: "flags" }, meta: { title: "Feature flags", kicker: "Platform" } },
  { path: "/roadmap", component: TablePage, props: { page: "roadmap" }, meta: { title: "Changelog & roadmap", kicker: "Growth" } },
];
