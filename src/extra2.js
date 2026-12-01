// Screens 26-31: integrations, legal, localisation, flags, changelog.
export const extra2 = {
  integrations: {
    title: "API & integrations",
    kicker: "Platform",
    intro: "Keys, webhooks, WinOLS and the rate limits each supplier is held to.",
    primary: { label: "Issue key", icon: "plus" },
    blocks: [
      {
        type: "tiles",
        items: [
          { label: "Active keys", value: "12", tone: "green", icon: "key" },
          { label: "Webhooks", value: "8 healthy", tone: "green", icon: "plug" },
          { label: "WinOLS workers", value: "0 online", tone: "red", icon: "database" },
          { label: "Rate limit", value: "600 / min", tone: "grey", icon: "bolt" },
        ],
      },
      {
        type: "table",
        title: "Supplier keys",
        columns: [
          { key: "supplier", label: "Supplier", type: "sub" },
          { key: "key", label: "Key", type: "mono" },
          { key: "scope", label: "Scope" },
          { key: "calls", label: "Calls (24h)", type: "num" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { supplier: "Zen Tune", key: "tc_live_****7f21", scope: "files, widgets", calls: 412, status: "Active" },
          { supplier: "OBD Coding", key: "tc_live_****9a03", scope: "files", calls: 118, status: "Active" },
          { supplier: "Diesel Dynamics", key: "tc_test_****44be", scope: "widgets", calls: 0, status: "Test" },
        ],
      },
      {
        type: "table",
        title: "Webhook deliveries",
        columns: [
          { key: "endpoint", label: "Endpoint" },
          { key: "event", label: "Event" },
          { key: "when", label: "Last delivery" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { endpoint: "zentune.co.uk/hooks/tc", event: "job.ready", when: "2 min ago", status: "Delivered" },
          { endpoint: "obdcoding.com/hooks/tc", event: "invoice.paid", when: "18 min ago", status: "Delivered" },
          { endpoint: "dieseldyn.co.nz/hooks/tc", event: "job.failed", when: "2 hours ago", status: "Retrying" },
        ],
      },
    ],
  },

  legal: {
    title: "Legal & pages",
    kicker: "System",
    intro: "Published policies, GDPR requests and the notices the portals have to show.",
    primary: { label: "New version", icon: "plus" },
    actions: [
      { icon: "eye", label: "Preview" },
      { icon: "pencil", label: "Edit" },
      { icon: "download", label: "Export" },
    ],
    tabs: [
      {
        label: "Policies",
        columns: [
          { key: "page", label: "Page" },
          { key: "version", label: "Version" },
          { key: "updated", label: "Updated" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { page: "Terms of service", version: "v3", updated: "2026-11-20", status: "Published" },
          { page: "Privacy policy", version: "v4", updated: "2026-11-20", status: "Published" },
          { page: "Refund policy", version: "v2", updated: "2026-10-02", status: "Published" },
          { page: "Cookie notice", version: "v1", updated: "2026-09-14", status: "Draft" },
        ],
      },
      {
        label: "GDPR requests",
        columns: [
          { key: "who", label: "Requested by", type: "sub" },
          { key: "kind", label: "Type" },
          { key: "due", label: "Due" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { who: "sam@torquelab.uk", kind: "Export", due: "2026-12-08", status: "In progress" },
          { who: "lee@mapmasters.co.za", kind: "Delete", due: "2026-12-11", status: "Pending" },
          { who: "old@revline.de", kind: "Delete", due: "2026-11-28", status: "Completed" },
        ],
      },
    ],
  },

  localisation: {
    title: "Languages & currencies",
    kicker: "System",
    intro: "Portal and widget translations, supported currencies, exchange rates and tax rules.",
    actions: [
      { icon: "pencil", label: "Edit" },
      { icon: "download", label: "Export" },
      { icon: "refresh", label: "Refresh rates" },
    ],
    tabs: [
      {
        label: "Currencies",
        columns: [
          { key: "code", label: "Currency", type: "mono" },
          { key: "rate", label: "Rate to AUD", type: "num" },
          { key: "updated", label: "Updated" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { code: "AUD", rate: 1, updated: "Base", status: "Active" },
          { code: "GBP", rate: 1.93, updated: "Today 06:00", status: "Active" },
          { code: "EUR", rate: 1.64, updated: "Today 06:00", status: "Active" },
          { code: "USD", rate: 1.52, updated: "Today 06:00", status: "Active" },
          { code: "NZD", rate: 0.91, updated: "Today 06:00", status: "Active" },
        ],
      },
      {
        label: "Languages",
        columns: [
          { key: "language", label: "Language" },
          { key: "coverage", label: "Translated", type: "num" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { language: "English", coverage: "100%", status: "Live" },
          { language: "German", coverage: "92%", status: "Live" },
          { language: "French", coverage: "64%", status: "Review" },
          { language: "Arabic", coverage: "18%", status: "Draft" },
        ],
      },
      {
        label: "Tax rules",
        columns: [
          { key: "country", label: "Country" },
          { key: "rate", label: "Rate", type: "num" },
          { key: "scheme", label: "Scheme" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { country: "Australia", rate: "10%", scheme: "GST", status: "Active" },
          { country: "United Kingdom", rate: "20%", scheme: "VAT", status: "Active" },
          { country: "New Zealand", rate: "15%", scheme: "GST", status: "Active" },
          { country: "Germany", rate: "19%", scheme: "VAT", status: "Active" },
        ],
      },
    ],
  },

  flags: {
    title: "Feature flags",
    kicker: "Platform",
    intro: "Turn features on per plan or per supplier and roll beta work out safely.",
    primary: { label: "New flag", icon: "plus" },
    actions: [
      { icon: "pencil", label: "Edit rollout" },
      { icon: "eye", label: "Audience" },
      { icon: "trash", label: "Delete", tone: "danger" },
    ],
    tabs: [
      {
        label: "Flags",
        columns: [
          { key: "flag", label: "Flag", type: "sub" },
          { key: "plans", label: "Plans" },
          { key: "suppliers", label: "Suppliers", type: "num" },
          { key: "rollout", label: "Rollout", type: "num" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { flag: "widgets.rego", plans: "Workshop, Group", suppliers: 6, rollout: "100%", status: "On" },
          { flag: "site_builder.themes_v2", plans: "Group", suppliers: 2, rollout: "25%", status: "Beta" },
          { flag: "winols.auto_match", plans: "All", suppliers: 0, rollout: "0%", status: "Off" },
          { flag: "billing.commission_v2", plans: "All", suppliers: 14, rollout: "50%", status: "Beta" },
        ],
      },
      {
        label: "Overrides",
        columns: [
          { key: "supplier", label: "Supplier" },
          { key: "flag", label: "Flag" },
          { key: "value", label: "Value", type: "status" },
          { key: "by", label: "Set by" },
        ],
        rows: [
          { supplier: "Zen Tune", flag: "widgets.rego", value: "On", by: "Rony" },
          { supplier: "OBD Coding", flag: "winols.auto_match", value: "Off", by: "Zen" },
        ],
      },
    ],
  },

  roadmap: {
    title: "Changelog & roadmap",
    kicker: "Growth",
    intro: "What shipped, what is planned, and what suppliers are asking for.",
    primary: { label: "New entry", icon: "plus" },
    actions: [
      { icon: "eye", label: "Preview" },
      { icon: "pencil", label: "Edit" },
      { icon: "mail", label: "Announce" },
    ],
    tabs: [
      {
        label: "Changelog",
        columns: [
          { key: "entry", label: "Entry", type: "sub" },
          { key: "version", label: "Version", type: "mono" },
          { key: "date", label: "Released" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { entry: "Rego lookup widget", version: "v0.9", date: "2026-11-28", status: "Published" },
          { entry: "Supplier invoices match obdcoding", version: "v0.9", date: "2026-11-30", status: "Published" },
          { entry: "Bosch CSV importer", version: "v1.0", date: "2026-12-03", status: "Scheduled" },
        ],
      },
      {
        label: "Roadmap",
        columns: [
          { key: "item", label: "Item", type: "sub" },
          { key: "quarter", label: "Target" },
          { key: "votes", label: "Votes", type: "num" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { item: "Autotuner / Magic / Alientech adapters", quarter: "Q1 2027", votes: 18, status: "Planned" },
          { item: "Mobile app for dealers", quarter: "Q2 2027", votes: 11, status: "Planned" },
          { item: "Supplier-to-supplier job marketplace", quarter: "Q2 2027", votes: 9, status: "Review" },
        ],
      },
      {
        label: "Feature requests",
        columns: [
          { key: "request", label: "Request", type: "sub" },
          { key: "supplier", label: "Supplier" },
          { key: "votes", label: "Votes", type: "num" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { request: "Bulk price import from CSV", supplier: "Zen Tune", votes: 7, status: "Open" },
          { request: "WhatsApp job notifications", supplier: "OBD Coding", votes: 6, status: "Open" },
          { request: "Deeper Bosch search filters", supplier: "Diesel Dynamics", votes: 3, status: "Accepted" },
        ],
      },
    ],
  },
};
