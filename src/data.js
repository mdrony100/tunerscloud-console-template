const money = (n) => `A$${n.toLocaleString("en-AU", { minimumFractionDigits: 2 })}`;

export const kpis = [
  { label: "MRR", value: money(49180), delta: "+8.4%", hint: "vs last month", icon: "bolt", tone: "brand" },
  { label: "Active suppliers", value: "128", delta: "+6", hint: "this week", icon: "building", tone: "blue" },
  { label: "New sign-ups", value: "23", delta: "+4", hint: "last 7 days", icon: "users", tone: "green" },
  { label: "Failed payments", value: "7", delta: "-2", hint: "needs attention", icon: "alert", tone: "red" },
];

export const revenueSeries = [18, 22, 21, 27, 31, 29, 36, 41, 44, 42, 48, 52];
export const revenueMonths = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

export const health = [
  { name: "API", value: "p95 184 ms", status: "ok" },
  { name: "Queue", value: "18 jobs waiting", status: "warn" },
  { name: "WinOLS worker", value: "3 online", status: "ok" },
  { name: "Stripe webhooks", value: "2 failures today", status: "bad" },
  { name: "Backups", value: "last run 04:00", status: "ok" },
];

const actions = {
  full: [
    { icon: "eye", label: "View" },
    { icon: "pencil", label: "Edit" },
    { icon: "copy", label: "Duplicate" },
    { icon: "trash", label: "Delete", tone: "danger" },
  ],
  tenant: [
    { icon: "eye", label: "Open supplier" },
    { icon: "pencil", label: "Edit plan" },
    { icon: "key", label: "Log in as supplier" },
    { icon: "trash", label: "Suspend", tone: "danger" },
  ],
};

export const pages = {
  suppliers: {
    intro: "Every tenant on the platform, with plan, usage and the actions that keep them running.",
    primary: { label: "New supplier", icon: "plus" },
    actions: actions.tenant,
    tabs: [
      {
        label: "All suppliers",
        columns: [
          { key: "company", label: "Supplier", type: "sub", sub: "slug" },
          { key: "plan", label: "Plan" },
          { key: "status", label: "Status", type: "status" },
          { key: "dealers", label: "Dealers", type: "num" },
          { key: "jobs", label: "Jobs 30d", type: "num" },
          { key: "mrr", label: "MRR", type: "num" },
          { key: "created", label: "Joined" },
        ],
        rows: [
          { company: "Zen Tune", slug: "zentune", plan: "Group", status: "Active", dealers: 24, jobs: 412, mrr: money(199), created: "12 Aug 2026" },
          { company: "Torque Lab", slug: "torquelab", plan: "Workshop", status: "Active", dealers: 9, jobs: 188, mrr: money(99), created: "03 Sep 2026" },
          { company: "Coastal Remaps", slug: "coastal", plan: "Workshop", status: "Trial", dealers: 3, jobs: 41, mrr: money(0), created: "21 Nov 2026" },
          { company: "Diesel Dynamics", slug: "diesel-dynamics", plan: "Starter", status: "Past due", dealers: 2, jobs: 27, mrr: money(49), created: "14 Jul 2026" },
          { company: "Highline Motorsport", slug: "highline", plan: "Group", status: "Active", dealers: 31, jobs: 507, mrr: money(199), created: "02 Jun 2026" },
          { company: "Map Masters", slug: "mapmasters", plan: "Starter", status: "Suspended", dealers: 1, jobs: 6, mrr: money(0), created: "09 Oct 2026" },
        ],
      },
      {
        label: "Awaiting approval",
        columns: [
          { key: "company", label: "Supplier", type: "sub", sub: "slug" },
          { key: "country", label: "Country" },
          { key: "docs", label: "Documents", type: "status" },
          { key: "requested", label: "Requested" },
        ],
        rows: [
          { company: "Alpine Tuning", slug: "alpine", country: "Australia", docs: "Pending", requested: "2 hours ago" },
          { company: "Nordic Files", slug: "nordic", country: "Sweden", docs: "Pending", requested: "yesterday" },
          { company: "Cape Performance", slug: "cape", country: "South Africa", docs: "Review", requested: "3 days ago" },
        ],
      },
    ],
  },
  dealers: {
    intro: "Every dealer across every supplier. One search, one status, one owner.",
    primary: { label: "Invite dealer", icon: "plus" },
    actions: [{ icon: "eye", label: "View" }, { icon: "pencil", label: "Edit credits" }, { icon: "trash", label: "Disable", tone: "danger" }],
    tabs: [
      {
        label: "All dealers",
        columns: [
          { key: "name", label: "Dealer", type: "sub", sub: "email" },
          { key: "supplier", label: "Supplier" },
          { key: "status", label: "Status", type: "status" },
          { key: "credits", label: "Credits", type: "num" },
          { key: "spend", label: "Spend 30d", type: "num" },
          { key: "last", label: "Last order" },
        ],
        rows: [
          { name: "Sam Whitfield", email: "sam@highline.com.au", supplier: "Highline Motorsport", status: "Active", credits: 46, spend: money(1840), last: "2 hours ago" },
          { name: "Priya Nair", email: "priya@torquelab.com.au", supplier: "Torque Lab", status: "Active", credits: 12, spend: money(620), last: "yesterday" },
          { name: "Dean Carter", email: "dean@zentune.com.au", supplier: "Zen Tune", status: "Active", credits: 88, spend: money(3120), last: "4 hours ago" },
          { name: "Mia Kovac", email: "mia@coastal.com.au", supplier: "Coastal Remaps", status: "Invited", credits: 0, spend: money(0), last: "never" },
          { name: "Lee Ferguson", email: "lee@diesel-dynamics.com.au", supplier: "Diesel Dynamics", status: "Disabled", credits: 3, spend: money(140), last: "19 days ago" },
        ],
      },
    ],
  },
  domains: {
    intro: "Custom domains, DNS and certificates, plus the portal and website settings behind them.",
    primary: { label: "Connect domain", icon: "plus" },
    actions: [{ icon: "refresh", label: "Re-check DNS" }, { icon: "eye", label: "Site settings" }, { icon: "trash", label: "Remove", tone: "danger" }],
    tabs: [
      {
        label: "Custom domains",
        columns: [
          { key: "host", label: "Domain", type: "mono" },
          { key: "supplier", label: "Supplier" },
          { key: "kind", label: "Serves" },
          { key: "dns", label: "DNS", type: "status" },
          { key: "ssl", label: "SSL", type: "status" },
          { key: "checked", label: "Last check" },
        ],
        rows: [
          { host: "zentune.com.au", supplier: "Zen Tune", kind: "Site + portal", dns: "Verified", ssl: "Active", checked: "12 min ago" },
          { host: "highlinemotorsport.com", supplier: "Highline Motorsport", kind: "Site + portal", dns: "Verified", ssl: "Active", checked: "12 min ago" },
          { host: "torquelab.com.au", supplier: "Torque Lab", kind: "Site", dns: "Pending", ssl: "Issuing", checked: "1 hour ago" },
          { host: "coastalremaps.com.au", supplier: "Coastal Remaps", kind: "Site + portal", dns: "Verified", ssl: "Active", checked: "2 hours ago" },
          { host: "dieseldyn.com.au", supplier: "Diesel Dynamics", kind: "Portal", dns: "Failed", ssl: "None", checked: "3 days ago" },
        ],
      },
      {
        label: "Platform subdomains",
        columns: [
          { key: "host", label: "Host", type: "mono" },
          { key: "supplier", label: "Supplier" },
          { key: "status", label: "Status", type: "status" },
          { key: "tls", label: "Certificate" },
        ],
        rows: [
          { host: "zentune.tunerscloud.com", supplier: "Zen Tune", status: "Active", tls: "Wildcard · renews 14 Jan" },
          { host: "portal.zentune.com.au", supplier: "Zen Tune", status: "Active", tls: "Let's Encrypt · renews 09 Jan" },
          { host: "torquelab.tunerscloud.com", supplier: "Torque Lab", status: "Active", tls: "Wildcard · renews 14 Jan" },
        ],
      },
    ],
  },
  billing: {
    intro: "Stripe subscriptions, invoices, dunning and coupons in one place.",
    primary: { label: "New invoice", icon: "plus" },
    actions: [{ icon: "eye", label: "Open" }, { icon: "download", label: "Download PDF" }, { icon: "refresh", label: "Retry payment" }],
    tabs: [
      {
        label: "Subscriptions",
        columns: [
          { key: "supplier", label: "Supplier" },
          { key: "plan", label: "Plan" },
          { key: "status", label: "Status", type: "status" },
          { key: "amount", label: "Amount", type: "num" },
          { key: "renews", label: "Renews" },
        ],
        rows: [
          { supplier: "Zen Tune", plan: "Group", status: "Active", amount: money(199), renews: "12 Dec 2026" },
          { supplier: "Highline Motorsport", plan: "Group", status: "Active", amount: money(199), renews: "02 Dec 2026" },
          { supplier: "Torque Lab", plan: "Workshop", status: "Active", amount: money(99), renews: "03 Dec 2026" },
          { supplier: "Diesel Dynamics", plan: "Starter", status: "Past due", amount: money(49), renews: "28 Nov 2026" },
        ],
      },
      {
        label: "Invoices",
        columns: [
          { key: "number", label: "Invoice", type: "mono" },
          { key: "supplier", label: "Supplier" },
          { key: "amount", label: "Amount", type: "num" },
          { key: "status", label: "Status", type: "status" },
          { key: "issued", label: "Issued" },
        ],
        rows: [
          { number: "INV-2026-0481", supplier: "Zen Tune", amount: money(199), status: "Paid", issued: "12 Nov 2026" },
          { number: "INV-2026-0480", supplier: "Torque Lab", amount: money(99), status: "Paid", issued: "03 Nov 2026" },
          { number: "INV-2026-0479", supplier: "Diesel Dynamics", amount: money(49), status: "Past due", issued: "28 Oct 2026" },
          { number: "INV-2026-0478", supplier: "Highline Motorsport", amount: money(199), status: "Refunded", issued: "02 Oct 2026" },
        ],
      },
      {
        label: "Failed payments",
        columns: [
          { key: "supplier", label: "Supplier" },
          { key: "amount", label: "Amount", type: "num" },
          { key: "reason", label: "Reason" },
          { key: "attempts", label: "Attempts", type: "num" },
          { key: "status", label: "Dunning", type: "status" },
        ],
        rows: [
          { supplier: "Diesel Dynamics", amount: money(49), reason: "card_declined", attempts: 3, status: "Final notice" },
          { supplier: "Map Masters", amount: money(49), reason: "insufficient_funds", attempts: 1, status: "Retrying" },
        ],
      },
      {
        label: "Coupons",
        columns: [
          { key: "code", label: "Code", type: "mono" },
          { key: "discount", label: "Discount" },
          { key: "uses", label: "Uses", type: "num" },
          { key: "status", label: "Status", type: "status" },
          { key: "expires", label: "Expires" },
        ],
        rows: [
          { code: "LAUNCH25", discount: "25% for 3 months", uses: 41, status: "Active", expires: "31 Dec 2026" },
          { code: "PILOT50", discount: "50% first month", uses: 4, status: "Active", expires: "31 Jan 2027" },
          { code: "SUMMER10", discount: "10% once", uses: 88, status: "Expired", expires: "30 Sep 2026" },
        ],
      },
    ],
  },
  widgets: {
    intro: "Vehicle, DTC, Bosch and rego widgets, the keys that lock them to a domain, and their usage.",
    primary: { label: "Issue widget key", icon: "key" },
    actions: [{ icon: "copy", label: "Copy key" }, { icon: "pencil", label: "Edit domain lock" }, { icon: "trash", label: "Revoke", tone: "danger" }],
    tabs: [
      {
        label: "Widgets",
        columns: [
          { key: "name", label: "Widget" },
          { key: "supplier", label: "Supplier" },
          { key: "key", label: "Key", type: "mono" },
          { key: "calls", label: "Calls 30d", type: "num" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { name: "Vehicle lookup", supplier: "Zen Tune", key: "wk_live_8f2a…c41", calls: 18420, status: "Active" },
          { name: "DTC search", supplier: "Zen Tune", key: "wk_live_8f2a…c41", calls: 6110, status: "Active" },
          { name: "Bosch ECU", supplier: "Highline Motorsport", key: "wk_live_2b71…9de", calls: 9340, status: "Active" },
          { name: "Rego lookup", supplier: "Torque Lab", key: "wk_live_5c03…71a", calls: 402, status: "Quota" },
          { name: "Vehicle lookup", supplier: "Coastal Remaps", key: "wk_test_11aa…0f2", calls: 88, status: "Test" },
        ],
      },
    ],
  },
  vehicleData: {
    intro: "Makes, models, engines and stages, the Bosch and DTC databases, and every import that landed.",
    primary: { label: "Import CSV / SQL", icon: "upload" },
    actions: [{ icon: "eye", label: "Browse rows" }, { icon: "pencil", label: "Edit" }, { icon: "trash", label: "Archive", tone: "danger" }],
    tabs: [
      {
        label: "Catalogue",
        columns: [
          { key: "make", label: "Make" },
          { key: "models", label: "Models", type: "num" },
          { key: "engines", label: "Engines", type: "num" },
          { key: "stages", label: "Stages", type: "num" },
          { key: "status", label: "Source", type: "status" },
        ],
        rows: [
          { make: "BMW", models: 128, engines: 412, stages: 1088, status: "Licensed" },
          { make: "Mercedes-Benz", models: 164, engines: 508, stages: 1320, status: "Licensed" },
          { make: "Volkswagen", models: 96, engines: 344, stages: 902, status: "Licensed" },
          { make: "Ford", models: 74, engines: 221, stages: 588, status: "Example" },
          { make: "Toyota", models: 61, engines: 188, stages: 470, status: "Example" },
        ],
      },
      {
        label: "Bosch & DTC",
        columns: [
          { key: "database", label: "Database" },
          { key: "rows", label: "Rows", type: "num" },
          { key: "version", label: "Version", type: "mono" },
          { key: "status", label: "Status", type: "status" },
          { key: "updated", label: "Updated" },
        ],
        rows: [
          { database: "Bosch ECU list", rows: 18422, version: "2026.11", status: "Current", updated: "22 Nov 2026" },
          { database: "DTC codes", rows: 9154, version: "2026.10", status: "Current", updated: "04 Nov 2026" },
          { database: "Bosch overrides", rows: 312, version: "2026.11", status: "Review", updated: "26 Nov 2026" },
        ],
      },
      {
        label: "Imports",
        columns: [
          { key: "file", label: "File", type: "mono" },
          { key: "rows", label: "Rows", type: "num" },
          { key: "status", label: "Result", type: "status" },
          { key: "when", label: "When" },
        ],
        rows: [
          { file: "mercedes-2026-11.sql", rows: 1320, status: "Imported", when: "26 Nov 2026" },
          { file: "mg-2026-11.sql", rows: 214, status: "Imported", when: "25 Nov 2026" },
          { file: "mini-2026-11.sql", rows: 96, status: "Rejected", when: "24 Nov 2026" },
        ],
      },
    ],
  },
  support: {
    intro: "Support tickets, forwarded jobs and file jobs that stalled across tenants.",
    primary: { label: "New ticket", icon: "plus" },
    actions: [{ icon: "eye", label: "Open" }, { icon: "refresh", label: "Re-queue" }, { icon: "trash", label: "Close", tone: "danger" }],
    tabs: [
      {
        label: "Tickets",
        columns: [
          { key: "subject", label: "Subject", type: "sub", sub: "supplier" },
          { key: "priority", label: "Priority", type: "status" },
          { key: "status", label: "Status", type: "status" },
          { key: "age", label: "Age" },
          { key: "owner", label: "Owner" },
        ],
        rows: [
          { subject: "Credits not applied after top-up", supplier: "Zen Tune", priority: "High", status: "Open", age: "3 h", owner: "Rony" },
          { subject: "Domain still shows pending DNS", supplier: "Torque Lab", priority: "Normal", status: "Open", age: "1 d", owner: "Zen" },
          { subject: "Bosch lookup returns no match", supplier: "Highline Motorsport", priority: "High", status: "Waiting", age: "2 d", owner: "Rony" },
          { subject: "Invoice PDF missing ABN", supplier: "Diesel Dynamics", priority: "Low", status: "Closed", age: "5 d", owner: "Zen" },
        ],
      },
      {
        label: "Stuck file jobs",
        columns: [
          { key: "reference", label: "Job", type: "mono" },
          { key: "supplier", label: "Supplier" },
          { key: "stage", label: "Stage" },
          { key: "status", label: "Status", type: "status" },
          { key: "waiting", label: "Waiting" },
        ],
        rows: [
          { reference: "J-10428", supplier: "Zen Tune", stage: "WinOLS read", status: "Stuck", waiting: "46 h" },
          { reference: "J-10426", supplier: "Torque Lab", stage: "Encrypt + upload", status: "Failed", waiting: "12 h" },
          { reference: "J-10419", supplier: "Highline Motorsport", stage: "Supplier review", status: "Stuck", waiting: "72 h" },
        ],
      },
      {
        label: "Forwarded jobs",
        columns: [
          { key: "reference", label: "Job", type: "mono" },
          { key: "from", label: "From" },
          { key: "to", label: "To" },
          { key: "status", label: "Status", type: "status" },
          { key: "value", label: "Value", type: "num" },
        ],
        rows: [
          { reference: "J-10431", from: "Zen Tune", to: "Highline Motorsport", status: "Accepted", value: money(180) },
          { reference: "J-10430", from: "Torque Lab", to: "Zen Tune", status: "Quoted", value: money(120) },
          { reference: "J-10427", from: "Coastal Remaps", to: "Zen Tune", status: "Declined", value: money(95) },
        ],
      },
    ],
  },
};

export const plans = [
  {
    name: "Starter", price: 49, blurb: "One workshop finding its feet.",
    limits: ["1 domain", "25 dealer credits / mo", "Vehicle + DTC widgets", "Email support"],
    tone: "grey",
  },
  {
    name: "Workshop", price: 99, blurb: "The everyday tuning business.", featured: true,
    limits: ["3 domains", "150 dealer credits / mo", "All widgets", "File portal + forwarding", "Priority support"],
    tone: "brand",
  },
  {
    name: "Group", price: 199, blurb: "Multiple sites, multiple brands.",
    limits: ["Unlimited domains", "600 dealer credits / mo", "White-label portal", "API keys + webhooks", "Named support"],
    tone: "blue",
  },
  {
    name: "Enterprise", price: null, blurb: "Networks and file suppliers.",
    limits: ["Custom credits", "Dedicated worker", "SSO + audit export", "SLA 99.9%"],
    tone: "green",
  },
];

export const addons = [
  { name: "Extra dealer credits", price: money(40), unit: "per 100 credits" },
  { name: "Rego lookup", price: money(0.09), unit: "per lookup" },
  { name: "SMS notifications", price: money(0.07), unit: "per message" },
  { name: "Second brand site", price: money(29), unit: "per month" },
];

export const staff = [
  { name: "Rony Mia", email: "rony@tunerscloud.com", role: "Owner", twofa: "On", last: "now" },
  { name: "Zen El-Kabbout", email: "zen@tunerscloud.com", role: "Admin", twofa: "On", last: "2 h ago" },
  { name: "Aisha Rahman", email: "aisha@tunerscloud.com", role: "Billing", twofa: "On", last: "yesterday" },
  { name: "Tom Beale", email: "tom@tunerscloud.com", role: "Support", twofa: "Off", last: "3 d ago" },
  { name: "Priya Nair", email: "priya@tunerscloud.com", role: "Read-only", twofa: "On", last: "1 w ago" },
];

export const audit = [
  { actor: "Rony Mia", action: "supplier.suspended", target: "mapmasters", ip: "203.0.113.24", when: "12 min ago" },
  { actor: "Zen El-Kabbout", action: "domain.reverified", target: "torquelab.com.au", ip: "203.0.113.51", when: "48 min ago" },
  { actor: "Aisha Rahman", action: "invoice.refunded", target: "INV-2026-0478", ip: "198.51.100.9", when: "2 h ago" },
  { actor: "Rony Mia", action: "staff.invited", target: "priya@tunerscloud.com", ip: "203.0.113.24", when: "yesterday" },
];
