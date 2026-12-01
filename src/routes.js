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
import Login from "./pages/Login.vue";
import Profile from "./pages/Profile.vue";

export default [
  { path: "/", redirect: "/dashboard" },
  { path: "/login", component: Login, meta: { title: "Sign in", public: true } },
  { path: "/profile", component: Profile, meta: { title: "Profile" } },
  { path: "/suppliers/new", component: RecordForm, props: { page: "suppliers" }, meta: { title: "New supplier" } },
  { path: "/suppliers/:id/edit", component: RecordForm, props: { page: "suppliers" }, meta: { title: "Edit supplier" } },
  { path: "/dealers/new", component: RecordForm, props: { page: "dealers" }, meta: { title: "New dealer" } },
  { path: "/dealers/:id/edit", component: RecordForm, props: { page: "dealers" }, meta: { title: "Edit dealer" } },
  { path: "/dealers/:id", component: RecordForm, props: { page: "dealers", readonly: true }, meta: { title: "Dealer" } },
  { path: "/leads/new", component: RecordForm, props: { page: "leads" }, meta: { title: "New lead" } },
  { path: "/leads/:id/edit", component: RecordForm, props: { page: "leads" }, meta: { title: "Edit lead" } },
  { path: "/onboarding/new", component: RecordForm, props: { page: "onboarding" }, meta: { title: "New onboarding" } },
  { path: "/onboarding/:id/edit", component: RecordForm, props: { page: "onboarding" }, meta: { title: "Edit onboarding" } },
  { path: "/onboarding", redirect: { path: "/leads", query: { tab: "onboarding" } } },
  { path: "/dashboard", component: Dashboard, meta: { title: "Dashboard" } },
  { path: "/suppliers", component: TablePage, props: { page: "suppliers" }, meta: { title: "Suppliers" } },
  { path: "/dealers", component: TablePage, props: { page: "dealers" }, meta: { title: "Dealers" } },
  { path: "/domains", component: TablePage, props: { page: "domains" }, meta: { title: "Domains & Sites" } },
  { path: "/plans", component: Plans, meta: { title: "Plans & Pricing" } },
  { path: "/billing/subscriptions/new", component: RecordForm, props: { page: "subscriptions", base: "/billing" }, meta: { title: "New subscription" } },
  { path: "/billing/subscriptions/:id/edit", component: RecordForm, props: { page: "subscriptions", base: "/billing" }, meta: { title: "Edit subscription" } },
  { path: "/billing/coupons/new", redirect: "/coupons/new" },
  { path: "/billing/coupons/:id/edit", redirect: (to) => `/coupons/${to.params.id}/edit` },
  { path: "/coupons/new", component: RecordForm, props: { page: "coupons" }, meta: { title: "New coupon" } },
  { path: "/coupons/:id/edit", component: RecordForm, props: { page: "coupons" }, meta: { title: "Edit coupon" } },
  { path: "/billing", component: TablePage, props: { page: "billing" }, meta: { title: "Subscriptions & Billing" } },
  { path: "/widgets/new", component: RecordForm, props: { page: "widgets" }, meta: { title: "New widget key" } },
  { path: "/widgets/:id/edit", component: RecordForm, props: { page: "widgets" }, meta: { title: "Edit widget key" } },
  { path: "/widgets", component: TablePage, props: { page: "widgets" }, meta: { title: "Widgets" } },
  { path: "/vehicle-data/tree", redirect: { path: "/vehicle-data", query: { tab: "tree" } } },
  { path: "/vehicle-data/makes/new", component: VehicleLevelForm, props: { level: "makes" }, meta: { title: "New make" } },
  { path: "/vehicle-data/makes/:id/edit", component: VehicleLevelForm, props: { level: "makes" }, meta: { title: "Edit make" } },
  { path: "/vehicle-data/models/new", component: VehicleLevelForm, props: { level: "models" }, meta: { title: "New model" } },
  { path: "/vehicle-data/models/:id/edit", component: VehicleLevelForm, props: { level: "models" }, meta: { title: "Edit model" } },
  { path: "/vehicle-data/years/new", component: VehicleLevelForm, props: { level: "years" }, meta: { title: "New year" } },
  { path: "/vehicle-data/years/:id/edit", component: VehicleLevelForm, props: { level: "years" }, meta: { title: "Edit year" } },
  { path: "/vehicle-data/engines/new", component: VehicleLevelForm, props: { level: "engines" }, meta: { title: "New engine" } },
  { path: "/vehicle-data/engines/:id/edit", component: VehicleLevelForm, props: { level: "engines" }, meta: { title: "Edit engine" } },
  { path: "/vehicle-data/new", component: VehicleForm, props: { page: "vehicles" }, meta: { title: "New vehicle" } },
  { path: "/vehicle-data/:id/edit", component: VehicleForm, props: { page: "vehicles" }, meta: { title: "Edit vehicle" } },
  { path: "/vehicle-data/:id", component: VehicleView, meta: { title: "Vehicle" } },
  { path: "/vehicle-data", component: TablePage, props: { page: "vehicleData" }, meta: { title: "Vehicle Data" } },
  { path: "/support", component: TablePage, props: { page: "support" }, meta: { title: "Support & Jobs" } },

  { path: "/invoices/new", component: RecordForm, props: { page: "invoices" }, meta: { title: "New invoice" } },
  { path: "/invoices/:id/edit", component: RecordForm, props: { page: "invoices" }, meta: { title: "Edit invoice" } },
  { path: "/invoices/:id", component: InvoiceView, meta: { title: "Invoice" } },
  { path: "/invoices", component: TablePage, props: { page: "invoices" }, meta: { title: "Invoices" } },
  { path: "/transactions/:ref", component: TransactionView, meta: { title: "Transaction" } },
  { path: "/transactions", component: TablePage, props: { page: "transactions" }, meta: { title: "Transactions" } },
  { path: "/coupons", component: TablePage, props: { page: "coupons" }, meta: { title: "Coupons & Promotions" } },
  { path: "/announcements/changelog/new", component: AnnouncementForm, props: { kind: "changelog" }, meta: { title: "New changelog entry" } },
  { path: "/announcements/changelog/:id/edit", component: AnnouncementForm, props: { kind: "changelog" }, meta: { title: "Edit changelog entry" } },
  { path: "/announcements/changelog/:id", component: AnnouncementView, props: { kind: "changelog" }, meta: { title: "Changelog entry" } },
  { path: "/announcements/new", component: AnnouncementForm, meta: { title: "New announcement" } },
  { path: "/announcements/:id/edit", component: AnnouncementForm, meta: { title: "Edit announcement" } },
  { path: "/announcements/:id", component: AnnouncementView, meta: { title: "Announcement" } },
  { path: "/announcements", component: TablePage, props: { page: "announcements" }, meta: { title: "Announcements" } },
  { path: "/backups", component: TablePage, props: { page: "backups" }, meta: { title: "Backups & Logs" } },
  { path: "/tickets/new", component: TicketForm, meta: { title: "New ticket" } },
  { path: "/tickets/:id/edit", component: TicketForm, meta: { title: "Edit ticket" } },
  { path: "/tickets/:id", component: TicketView, meta: { title: "Ticket" } },
  { path: "/tickets", redirect: "/support" },
  { path: "/gateways", component: Gateways, meta: { title: "Payment Gateways" } },
  { path: "/email", component: PanelPage, props: { page: "email" }, meta: { title: "Email Settings" } },
  { path: "/sms", component: PanelPage, props: { page: "sms" }, meta: { title: "SMS & Notifications" } },
  { path: "/health", component: PanelPage, props: { page: "health" }, meta: { title: "Server & Health" } },
  { path: "/reports", component: PanelPage, props: { page: "reports" }, meta: { title: "Reports & Analytics" } },
  { path: "/settings", component: Settings, meta: { title: "Settings & Staff" } },
  { path: "/leads", component: TablePage, props: { page: "leads" }, meta: { title: "Leads & Onboarding" } },
  { path: "/catalogue/services/new", component: ServiceForm, props: { kind: "service" }, meta: { title: "New service" } },
  { path: "/catalogue/services/:id/edit", component: ServiceForm, props: { kind: "service" }, meta: { title: "Edit service" } },
  { path: "/catalogue/packages/new", component: ServiceForm, props: { kind: "package" }, meta: { title: "New credit package" } },
  { path: "/catalogue/packages/:id/edit", component: ServiceForm, props: { kind: "package" }, meta: { title: "Edit credit package" } },
  { path: "/catalogue", component: TablePage, props: { page: "catalogue" }, meta: { title: "File Services" } },
  { path: "/wallets/:id", component: WalletView, meta: { title: "Wallet" } },
  { path: "/wallets", component: TablePage, props: { page: "wallets" }, meta: { title: "Credits & Wallets" } },
  { path: "/security", component: PanelPage, props: { page: "security" }, meta: { title: "Security" } },
  { path: "/integrations", component: PanelPage, props: { page: "integrations" }, meta: { title: "API & Integrations" } },
  { path: "/legal/policies/new", component: LegalForm, meta: { title: "New policy" } },
  { path: "/legal/policies/:id/edit", component: LegalForm, meta: { title: "Edit policy" } },
  { path: "/legal/policies/:id", component: LegalView, meta: { title: "Policy" } },
  { path: "/legal/gdpr/new", component: LegalForm, props: { kind: "gdpr" }, meta: { title: "New GDPR request" } },
  { path: "/legal/gdpr/:id/edit", component: LegalForm, props: { kind: "gdpr" }, meta: { title: "Edit GDPR request" } },
  { path: "/legal/gdpr/:id", component: LegalView, props: { kind: "gdpr" }, meta: { title: "GDPR request" } },
  { path: "/legal", component: TablePage, props: { page: "legal" }, meta: { title: "Legal & Pages" } },
  { path: "/localisation/currency/:id/edit", component: LocalisationForm, props: { kind: "currency" }, meta: { title: "Edit currency" } },
  { path: "/localisation/language/:id/edit", component: LocalisationForm, props: { kind: "language" }, meta: { title: "Edit language" } },
  { path: "/localisation/tax/:id/edit", component: LocalisationForm, props: { kind: "tax" }, meta: { title: "Edit tax rule" } },
  { path: "/localisation", component: TablePage, props: { page: "localisation" }, meta: { title: "Languages & Currencies" } },
  { path: "/flags/new", component: FlagForm, meta: { title: "New flag" } },
  { path: "/flags/:id/edit", component: FlagForm, meta: { title: "Edit flag" } },
  { path: "/flags/:id", component: FlagView, meta: { title: "Feature flag" } },
  { path: "/flags", component: TablePage, props: { page: "flags" }, meta: { title: "Feature Flags" } },
  { path: "/roadmap", redirect: "/announcements" },
];
