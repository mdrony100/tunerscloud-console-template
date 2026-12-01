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
          { key: "make", label: "Vehicle", type: "sub", sub: "model" },
          { key: "year", label: "Year / generation" },
          { key: "engine", label: "Engine" },
          { key: "power", label: "Power", type: "num" },
          { key: "torque", label: "Torque", type: "num" },
          { key: "gainPower", label: "Gain", type: "num" },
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

const inv = (n, s, i, d, a, tax, st) => ({ no: n, supplier: s, issued: i, due: d, amount: a, tax, status: st });

Object.assign(pages, {
  invoices: {
    title: "Invoices",
    kicker: "Billing",
    intro: "Every invoice issued to suppliers, with tax, credit notes and manual billing.",
    primary: { label: "New invoice", icon: "plus" },
    actions: [{ icon: "eye", label: "View" }, { icon: "download", label: "Download PDF" }, { icon: "pencil", label: "Edit" }, { icon: "trash", label: "Void", tone: "danger" }],
    tabs: [
      { label: "All invoices", columns: [
        { key: "no", label: "Invoice", type: "sub" }, { key: "supplier", label: "Supplier" },
        { key: "issued", label: "Issued" }, { key: "due", label: "Due" },
        { key: "amount", label: "Amount", type: "money", align: "right" },
        { key: "tax", label: "Tax", align: "right" }, { key: "status", label: "Status", type: "status" },
      ], rows: [
        inv("INV-2026-0148", "zentune", "2026-11-01", "2026-11-15", 9900, "A$900", "Paid"),
        inv("INV-2026-0147", "torquehaus", "2026-11-01", "2026-11-15", 4950, "A$450", "Paid"),
        inv("INV-2026-0146", "remapworks", "2026-11-01", "2026-11-15", 19900, "A$1,809", "Due"),
        inv("INV-2026-0145", "northern-tune", "2026-10-01", "2026-10-15", 4950, "A$450", "Overdue"),
        inv("INV-2026-0144", "diesel-lab", "2026-10-01", "2026-10-15", 9900, "A$900", "Overdue"),
        inv("INV-2026-0143", "mapforce", "2026-09-01", "2026-09-15", 19900, "A$1,809", "Paid"),
      ] },
      { label: "Overdue", columns: [
        { key: "no", label: "Invoice", type: "sub" }, { key: "supplier", label: "Supplier" },
        { key: "due", label: "Due" }, { key: "amount", label: "Amount", type: "money", align: "right" },
        { key: "status", label: "Status", type: "status" },
      ], rows: [
        inv("INV-2026-0145", "northern-tune", "2026-10-01", "2026-10-15", 4950, "A$450", "Overdue"),
        inv("INV-2026-0144", "diesel-lab", "2026-10-01", "2026-10-15", 9900, "A$900", "Overdue"),
      ] },
      { label: "Credit notes", columns: [
        { key: "no", label: "Credit note", type: "sub" }, { key: "supplier", label: "Supplier" },
        { key: "issued", label: "Issued" }, { key: "amount", label: "Amount", type: "money", align: "right" },
        { key: "status", label: "Status", type: "status" },
      ], rows: [
        inv("CN-2026-0031", "mapforce", "2026-11-08", -4950, "A$450", "Applied"),
        inv("CN-2026-0030", "torquehaus", "2026-10-22", -990, "A$90", "Applied"),
      ] },
    ],
  },

  transactions: {
    title: "Transactions",
    kicker: "Billing",
    intro: "Every charge, refund, payout and failed payment across the platform.",
    primary: { label: "Export CSV", icon: "download" },
    actions: [{ icon: "eye", label: "Open" }, { icon: "download", label: "Receipt" }, { icon: "refresh", label: "Retry", tone: "warn" }],
    tabs: [
      { label: "All", columns: [
        { key: "ref", label: "Reference", type: "mono" }, { key: "supplier", label: "Supplier" },
        { key: "kind", label: "Type" }, { key: "amount", label: "Amount", type: "money", align: "right" },
        { key: "fee", label: "Fee", align: "right" }, { key: "when", label: "When" },
        { key: "status", label: "Status", type: "status" },
      ], rows: [
        { ref: "pi_3Qk2Ld", supplier: "zentune", kind: "Charge", amount: 9900, fee: "A$2.63", when: "2026-11-29 08:12", status: "Succeeded" },
        { ref: "pi_3Qk1Xa", supplier: "torquehaus", kind: "Charge", amount: 4950, fee: "A$1.74", when: "2026-11-28 19:40", status: "Succeeded" },
        { ref: "re_3Qjz8p", supplier: "mapforce", kind: "Refund", amount: -9900, fee: "A$0.00", when: "2026-11-27 11:03", status: "Refunded" },
        { ref: "po_9Fh2", supplier: "northern-tune", kind: "Payout", amount: -128400, fee: "A$0.00", when: "2026-11-26 02:00", status: "Paid out" },
        { ref: "pi_3Qjw2c", supplier: "diesel-lab", kind: "Charge", amount: 19900, fee: "A$0.00", when: "2026-11-25 17:22", status: "Failed" },
      ] },
      { label: "Failed", columns: [
        { key: "ref", label: "Reference", type: "mono" }, { key: "supplier", label: "Supplier" },
        { key: "amount", label: "Amount", type: "money", align: "right" }, { key: "when", label: "Attempted" },
        { key: "status", label: "Status", type: "status" },
      ], rows: [
        { ref: "pi_3Qjw2c", supplier: "diesel-lab", amount: 19900, when: "2026-11-25 17:22", status: "Failed" },
        { ref: "pi_3Qjt9r", supplier: "northern-tune", amount: 4950, when: "2026-11-24 06:11", status: "Failed" },
      ] },
    ],
  },

  coupons: {
    title: "Coupons & promotions",
    kicker: "Billing",
    intro: "Discount codes, trial extensions, referral credits and launch offers.",
    primary: { label: "New coupon", icon: "plus" },
    actions: [{ icon: "copy", label: "Copy code" }, { icon: "pencil", label: "Edit" }, { icon: "trash", label: "Disable", tone: "danger" }],
    tabs: [
      { label: "Codes", columns: [
        { key: "code", label: "Code", type: "mono" }, { key: "kind", label: "Type" },
        { key: "value", label: "Value" }, { key: "uses", label: "Redeemed", align: "right" },
        { key: "expires", label: "Expires" }, { key: "status", label: "Status", type: "status" },
      ], rows: [
        { code: "LAUNCH25", kind: "25% off, 3 months", value: "25%", uses: 14, expires: "2026-12-31", status: "Active" },
        { code: "TRIAL30", kind: "Trial extension", value: "30 days", uses: 6, expires: "2027-01-31", status: "Active" },
        { code: "REFER50", kind: "Referral credit", value: "A$50", uses: 23, expires: "2027-06-30", status: "Active" },
        { code: "BLACKFRIDAY", kind: "40% off, 1 month", value: "40%", uses: 41, expires: "2026-11-30", status: "Expired" },
      ] },
      { label: "Launch offers", columns: [
        { key: "code", label: "Offer", type: "sub" }, { key: "value", label: "Value" },
        { key: "uses", label: "Claimed", align: "right" }, { key: "expires", label: "Ends" },
        { key: "status", label: "Status", type: "status" },
      ], rows: [
        { code: "Founding supplier", kind: "First 20 suppliers", value: "Free setup", uses: 12, expires: "2026-12-31", status: "Active" },
        { code: "Migration credit", kind: "Switch from a competitor", value: "A$200", uses: 3, expires: "2027-03-31", status: "Active" },
      ] },
    ],
  },

  announcements: {
    title: "Announcements",
    kicker: "Messaging",
    intro: "Broadcast messages, banners and changelog entries for suppliers and dealers.",
    primary: { label: "New announcement", icon: "plus" },
    actions: [{ icon: "eye", label: "Preview" }, { icon: "pencil", label: "Edit" }, { icon: "trash", label: "Withdraw", tone: "danger" }],
    tabs: [
      { label: "Announcements", columns: [
        { key: "title", label: "Title", type: "sub" }, { key: "audience", label: "Audience" },
        { key: "channel", label: "Channel" }, { key: "sent", label: "Sent" },
        { key: "status", label: "Status", type: "status" },
      ], rows: [
        { title: "Scheduled maintenance", audience: "All suppliers", channel: "Banner + email", sent: "2026-11-28", status: "Published" },
        { title: "Widget API v2 is live", audience: "Suppliers with widgets", channel: "In-app", sent: "2026-11-21", status: "Published" },
        { title: "December price change", audience: "All suppliers", channel: "Email", sent: "2026-12-01", status: "Scheduled" },
      ] },
      { label: "Changelog", columns: [
        { key: "title", label: "Entry", type: "sub" }, { key: "audience", label: "Visible to" },
        { key: "sent", label: "Date" }, { key: "status", label: "Status", type: "status" },
      ], rows: [
        { title: "Bosch search added to the supplier panel", audience: "Everyone", sent: "2026-11-30", status: "Published" },
        { title: "Invoice PDFs now carry your GST number", audience: "Everyone", sent: "2026-11-24", status: "Published" },
      ] },
    ],
  },

  backups: {
    title: "Backups & logs",
    kicker: "System",
    intro: "Backup schedule and history, system logs, failed queue jobs and API request logs.",
    primary: { label: "Run backup now", icon: "refresh" },
    actions: [{ icon: "download", label: "Download" }, { icon: "eye", label: "Inspect" }, { icon: "refresh", label: "Restore", tone: "warn" }],
    tabs: [
      { label: "Schedule", columns: [
        { key: "job", label: "Job", type: "sub" }, { key: "when", label: "Runs" },
        { key: "retention", label: "Retention" }, { key: "last", label: "Last run" },
        { key: "status", label: "Status", type: "status" },
      ], rows: [
        { job: "Database dump", when: "Daily 02:00", retention: "30 days", last: "2026-12-01 02:00", status: "OK" },
        { job: "Encrypted file store", when: "Daily 03:00", retention: "14 days", last: "2026-12-01 03:00", status: "OK" },
        { job: "Off-site copy", when: "Weekly Sun 04:00", retention: "90 days", last: "2026-11-29 04:00", status: "OK" },
        { job: "Restore drill", when: "Monthly", retention: "-", last: "2026-11-02 10:00", status: "Pending" },
      ] },
      { label: "Failed jobs", columns: [
        { key: "job", label: "Job", type: "sub" }, { key: "when", label: "Failed at" },
        { key: "last", label: "Error" }, { key: "status", label: "Status", type: "status" },
      ], rows: [
        { job: "WinOLS match", when: "2026-12-01 07:41", last: "Worker timeout after 120s", status: "Stuck" },
        { job: "Invoice email", when: "2026-11-30 18:02", last: "SMTP 421 try again later", status: "Retrying" },
      ] },
      { label: "API requests", columns: [
        { key: "job", label: "Endpoint", type: "mono" }, { key: "when", label: "When" },
        { key: "last", label: "Status" }, { key: "status", label: "Result", type: "status" },
      ], rows: [
        { job: "GET /api/widgets/vehicle", when: "2026-12-01 09:12", last: "200 · 84ms", status: "OK" },
        { job: "POST /api/staff/tenants", when: "2026-12-01 09:04", last: "201 · 132ms", status: "OK" },
        { job: "GET /api/portal/files", when: "2026-12-01 08:55", last: "403 · 12ms", status: "Denied" },
      ] },
    ],
  },

  tickets: {
    title: "Support tickets",
    kicker: "Suppliers",
    intro: "Supplier conversations with the TunersCloud support team.",
    primary: { label: "New ticket", icon: "plus" },
    actions: [{ icon: "eye", label: "Open thread" }, { icon: "pencil", label: "Assign" }, { icon: "trash", label: "Close", tone: "danger" }],
    tabs: [
      { label: "Open", columns: [
        { key: "ref", label: "Ticket", type: "mono" }, { key: "title", label: "Subject" },
        { key: "supplier", label: "Supplier" }, { key: "priority", label: "Priority" },
        { key: "updated", label: "Updated" }, { key: "status", label: "Status", type: "status" },
      ], rows: [
        { ref: "TC-2841", title: "Widget key rejected on new domain", supplier: "torquehaus", priority: "High", updated: "12 min ago", status: "Open" },
        { ref: "TC-2839", title: "Invoice GST number is wrong", supplier: "remapworks", priority: "Normal", updated: "1 h ago", status: "Open" },
        { ref: "TC-2836", title: "Dealer credits not showing", supplier: "diesel-lab", priority: "High", updated: "3 h ago", status: "Waiting" },
      ] },
      { label: "Resolved", columns: [
        { key: "ref", label: "Ticket", type: "mono" }, { key: "title", label: "Subject" },
        { key: "supplier", label: "Supplier" }, { key: "updated", label: "Closed" },
        { key: "status", label: "Status", type: "status" },
      ], rows: [
        { ref: "TC-2810", title: "Move portal to portal.example.com", supplier: "zentune", updated: "2026-11-27", status: "Resolved" },
        { ref: "TC-2799", title: "CSV import failed on Bosch sheet", supplier: "mapforce", updated: "2026-11-25", status: "Resolved" },
      ] },
    ],
  },
});

Object.assign(pages, {
  gateways: {
    title: "Payment gateways",
    kicker: "Billing",
    intro: "Keys, webhook health and the gateways each supplier is allowed to use.",
    footnote: "Secrets are stored encrypted. Values here are masked and never printed in full.",
    blocks: [
      { type: "tiles", items: [
        { label: "Stripe", value: "Live", status: "OK", hint: "Webhook signing verified 4 min ago" },
        { label: "PayPal", value: "Live", status: "OK", hint: "REST app · AU merchant" },
        { label: "Test mode", value: "Off", status: "Off", hint: "Supplier sandboxes use the fake gateway" },
        { label: "Last webhook", value: "4 min", status: "OK", hint: "invoice.paid · 200" },
      ] },
      { type: "form", title: "Stripe keys", status: "Live", fields: [
        { label: "Publishable key", value: "pk_live_51Q••••••••••••", hint: "Used by the supplier checkout" },
        { label: "Secret key", value: "sk_live_51Q••••••••••••", type: "password", hint: "Rotated 2026-11-12" },
        { label: "Webhook secret", value: "whsec_9f••••••••••••", type: "password", hint: "Endpoint /api/stripe/webhook" },
        { label: "Application fee", value: "120 bps", hint: "Platform share on dealer credit sales" },
      ] },
      { type: "table", title: "Allowed gateways", columns: [
        { key: "supplier", label: "Supplier" }, { key: "stripe", label: "Stripe" },
        { key: "paypal", label: "PayPal" }, { key: "status", label: "Status", type: "status" },
      ], rows: [
        { supplier: "zentune", stripe: "Allowed", paypal: "Allowed", status: "Active" },
        { supplier: "torquehaus", stripe: "Allowed", paypal: "Not allowed", status: "Active" },
        { supplier: "remapworks", stripe: "Allowed", paypal: "Allowed", status: "Active" },
        { supplier: "diesel-lab", stripe: "Suspended", paypal: "Suspended", status: "Past due" },
      ] },
    ],
  },

  email: {
    title: "Email settings",
    kicker: "Messaging",
    intro: "SMTP provider, templates, send log and bounces.",
    blocks: [
      { type: "tiles", items: [
        { label: "Provider", value: "Postmark", status: "OK", hint: "Transactional stream" },
        { label: "Sent today", value: "184", hint: "0 bounced, 1 complaint" },
        { label: "Bounce rate", value: "0.4%", status: "OK", hint: "30-day rolling" },
        { label: "Queue", value: "2", hint: "Retrying after a 421" },
      ] },
      { type: "form", title: "SMTP", status: "OK", fields: [
        { label: "Host", value: "smtp.postmarkapp.com" },
        { label: "Port", value: "587" },
        { label: "Username", value: "tunerscloud" },
        { label: "Password", value: "••••••••••••", type: "password" },
        { label: "From name", value: "TunersCloud" },
        { label: "From address", value: "billing@tunerscloud.com" },
      ] },
      { type: "table", title: "Templates", columns: [
        { key: "name", label: "Template" }, { key: "subject", label: "Subject" },
        { key: "updated", label: "Updated" }, { key: "status", label: "Status", type: "status" },
      ], rows: [
        { name: "Welcome", subject: "Your TunersCloud workspace is ready", updated: "2026-11-18", status: "Active" },
        { name: "Invoice", subject: "Invoice {{number}} from TunersCloud", updated: "2026-11-24", status: "Active" },
        { name: "Payment failed", subject: "We could not charge your card", updated: "2026-11-24", status: "Active" },
        { name: "Job ready", subject: "Your file is ready to download", updated: "2026-11-29", status: "Active" },
      ] },
      { type: "table", title: "Recent sends", columns: [
        { key: "to", label: "To" }, { key: "template", label: "Template" },
        { key: "when", label: "When" }, { key: "status", label: "Result", type: "status" },
      ], rows: [
        { to: "ops@zentune.com", template: "Invoice", when: "2026-12-01 09:02", status: "Sent" },
        { to: "hello@torquehaus.co", template: "Job ready", when: "2026-12-01 08:41", status: "Sent" },
        { to: "accounts@diesel-lab.com", template: "Payment failed", when: "2026-12-01 07:15", status: "Failed" },
      ] },
    ],
  },

  sms: {
    title: "SMS & notifications",
    kicker: "Messaging",
    intro: "SMS provider, templates, push and in-app notifications, credits and delivery log.",
    blocks: [
      { type: "tiles", items: [
        { label: "Provider", value: "Twilio", status: "OK", hint: "AU sender ID TunersCloud" },
        { label: "Credits left", value: "4,820", hint: "About 1,600 messages" },
        { label: "Sent today", value: "128", hint: "3 failed, 1 opt-out" },
        { label: "Push", value: "On", status: "OK", hint: "Web push for staff and suppliers" },
      ] },
      { type: "form", title: "Provider", status: "OK", fields: [
        { label: "Account SID", value: "AC8f••••••••••••" },
        { label: "Auth token", value: "••••••••••••", type: "password" },
        { label: "Sender ID", value: "TunersCloud" },
        { label: "Fallback", value: "Email after 10 minutes" },
      ] },
      { type: "table", title: "Templates", columns: [
        { key: "name", label: "Template" }, { key: "body", label: "Message" }, { key: "status", label: "Status", type: "status" },
      ], rows: [
        { name: "File ready", body: "Your tuning file is ready: {{link}}", status: "Active" },
        { name: "Payment failed", body: "Card declined. Update billing: {{link}}", status: "Active" },
        { name: "Trial ending", body: "Trial ends in 3 days.", status: "Active" },
      ] },
      { type: "table", title: "Delivery log", columns: [
        { key: "to", label: "To" }, { key: "template", label: "Template" },
        { key: "when", label: "When" }, { key: "status", label: "Result", type: "status" },
      ], rows: [
        { to: "+61 4•• ••• 218", template: "File ready", when: "2026-12-01 09:10", status: "Delivered" },
        { to: "+61 4•• ••• 907", template: "Payment failed", when: "2026-12-01 07:16", status: "Failed" },
      ] },
    ],
  },

  health: {
    title: "Server & health",
    kicker: "System",
    intro: "Server, queue, cron, storage, database, SSL and Cloudflare status with the error log.",
    blocks: [
      { type: "tiles", items: [
        { label: "API", value: "142 ms", status: "OK", hint: "p95 over 5 minutes" },
        { label: "Queue", value: "6 jobs", status: "Warn", hint: "WinOLS worker idle 4 min" },
        { label: "Cron", value: "On time", status: "OK", hint: "Last run 09:00" },
        { label: "Database", value: "38%", status: "OK", hint: "18 GB of 48 GB" },
        { label: "Storage", value: "61%", status: "OK", hint: "1.2 TB of 2 TB" },
        { label: "SSL", value: "42 days", status: "OK", hint: "Auto renew via cPanel" },
        { label: "Cloudflare", value: "Proxied", status: "OK", hint: "2 rules, 0 bypasses" },
        { label: "Error rate", value: "0.3%", status: "Warn", hint: "12 errors in the last hour" },
      ] },
      { type: "table", title: "Error log", columns: [
        { key: "when", label: "When" }, { key: "where", label: "Where" },
        { key: "message", label: "Message" }, { key: "status", label: "Severity", type: "status" },
      ], rows: [
        { when: "09:14", where: "WinOLS worker", message: "Timeout after 120s on job J-8841", status: "Error" },
        { when: "08:52", where: "Stripe webhook", message: "Signature mismatch, retried OK", status: "Warn" },
        { when: "08:03", where: "Mail", message: "421 try again later from Postmark", status: "Warn" },
      ] },
    ],
  },

  reports: {
    title: "Reports & analytics",
    kicker: "Overview",
    intro: "MRR and churn, revenue by plan, growth, file job volume and widget usage.",
    blocks: [
      { type: "tiles", items: [
        { label: "MRR", value: "A$49,180", status: "OK", hint: "+8.4% vs last month" },
        { label: "Churn", value: "1.8%", status: "Warn", hint: "2 suppliers this month" },
        { label: "Net revenue", value: "A$52,940", hint: "After refunds and credits" },
        { label: "ARPU", value: "A$131", hint: "Per active supplier" },
      ] },
      { type: "bars", title: "Revenue by plan (this month)", max: 26000, items: [
        { label: "Group", value: 24800, display: "A$24,800" },
        { label: "Workshop", value: 17400, display: "A$17,400" },
        { label: "Starter", value: 5200, display: "A$5,200" },
        { label: "Enterprise", value: 1780, display: "A$1,780" },
      ] },
      { type: "bars", title: "File jobs (last 6 months)", max: 520, items: [
        { label: "Jun", value: 280 }, { label: "Jul", value: 320 }, { label: "Aug", value: 361 },
        { label: "Sep", value: 404 }, { label: "Oct", value: 468 }, { label: "Nov", value: 512 },
      ] },
      { type: "table", title: "Widget usage", columns: [
        { key: "widget", label: "Widget" }, { key: "suppliers", label: "Suppliers", },
        { key: "calls", label: "Calls / month" }, { key: "status", label: "Status", type: "status" },
      ], rows: [
        { widget: "Vehicle lookup", suppliers: 14, calls: "1.24 M", status: "OK" },
        { widget: "DTC search", suppliers: 11, calls: "418 k", status: "OK" },
        { widget: "Bosch ECU", suppliers: 7, calls: "96 k", status: "OK" },
        { widget: "Rego lookup", suppliers: 4, calls: "12 k", status: "Quota" },
      ] },
    ],
  },
});
