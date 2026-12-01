// Screens 22-31: growth, risk and day-to-day control.
export const extra = {
  leads: {
    title: "Leads & Onboarding",
    kicker: "Growth",
    intro: "Trial sign-ups, demo requests and the onboarding checklist, with who owns the follow-up.",
    primary: { label: "Add lead", icon: "plus" },
    actions: [
      { icon: "eye", label: "View" },
      { icon: "pencil", label: "Edit" },
      { icon: "trash", label: "Delete", tone: "danger" },
    ],
    tabs: [
      {
        key: "leads",
        label: "Leads",
        columns: [
          { key: "company", label: "Company", type: "sub" },
          { key: "contact", label: "Contact" },
          { key: "source", label: "Source" },
          { key: "stage", label: "Stage", type: "status" },
          { key: "owner", label: "Owner" },
          { key: "next", label: "Next follow-up" },
        ],
        rows: [
          { id: "torque-lab", company: "Torque Lab", contact: "daz@torquelab.uk", source: "Trial", stage: "Trial running", owner: "Rony", next: "Today 16:00" },
          { id: "coastal-remaps", company: "Coastal Remaps", contact: "sam@coastalremaps.au", source: "Demo request", stage: "Demo booked", owner: "Zen", next: "Thu 10:00" },
          { id: "diesel-dynamics", company: "Diesel Dynamics", contact: "info@dieseldyn.co.nz", source: "Referral", stage: "Onboarding stuck", owner: "Rony", next: "Tomorrow" },
          { id: "revline-tuning", company: "Revline Tuning", contact: "hello@revline.de", source: "Pricing page", stage: "Abandoned", owner: "Unassigned", next: "Overdue 2 days" },
          { id: "map-masters", company: "Map Masters", contact: "lee@mapmasters.co.za", source: "Webinar", stage: "Won", owner: "Zen", next: "Kick-off done" },
        ],
      },
      {
        key: "onboarding",
        label: "Onboarding",
        columns: [
          { key: "supplier", label: "Supplier", type: "sub" },
          { key: "domain", label: "Domain", type: "status" },
          { key: "gateway", label: "Gateway", type: "status" },
          { key: "prices", label: "Prices", type: "status" },
          { key: "job", label: "First job", type: "status" },
          { key: "progress", label: "Done", type: "num" },
          { key: "owner", label: "Owner" },
        ],
        rows: [
          { id: "diesel-dynamics", supplier: "Diesel Dynamics", domain: "Verified", gateway: "Pending", prices: "Set", job: "Waiting", progress: "2 of 4", owner: "Rony" },
          { id: "torque-lab", supplier: "Torque Lab", domain: "Verified", gateway: "Verified", prices: "Pending", job: "Waiting", progress: "2 of 4", owner: "Zen" },
          { id: "coastal-remaps", supplier: "Coastal Remaps", domain: "Pending", gateway: "Pending", prices: "Pending", job: "Waiting", progress: "1 of 4", owner: "Rony" },
          { id: "map-masters", supplier: "Map Masters", domain: "Verified", gateway: "Verified", prices: "Set", job: "Received", progress: "4 of 4", owner: "Zen" },
        ],
      },
      {
        key: "complete",
        label: "Complete",
        columns: [
          { key: "supplier", label: "Supplier", type: "sub" },
          { key: "completed", label: "Completed" },
          { key: "days", label: "Days to launch", type: "num" },
          { key: "owner", label: "Owner" },
        ],
        rows: [
          { id: "zen-tune", supplier: "Zen Tune", completed: "2026-11-18", days: 2, owner: "Rony" },
          { id: "obd-coding", supplier: "OBD Coding", completed: "2026-11-24", days: 3, owner: "Zen" },
        ],
      },
    ],
  },

  onboarding: {
    title: "Onboarding",
    kicker: "Growth",
    intro: "The checklist every new supplier has to clear, and exactly who is stuck where.",
    actions: [
      { icon: "eye", label: "Open checklist" },
      { icon: "mail", label: "Send reminder" },
      { icon: "refresh", label: "Re-run checks" },
    ],
    tabs: [
      {
        label: "In progress",
        columns: [
          { key: "supplier", label: "Supplier", type: "sub" },
          { key: "domain", label: "Domain", type: "status" },
          { key: "gateway", label: "Gateway", type: "status" },
          { key: "prices", label: "Prices", type: "status" },
          { key: "job", label: "First job", type: "status" },
          { key: "progress", label: "Done", type: "num" },
          { key: "owner", label: "Owner" },
        ],
        rows: [
          { id: "diesel-dynamics", supplier: "Diesel Dynamics", domain: "Verified", gateway: "Pending", prices: "Set", job: "Waiting", progress: "2 of 4", owner: "Rony" },
          { id: "torque-lab", supplier: "Torque Lab", domain: "Verified", gateway: "Verified", prices: "Pending", job: "Waiting", progress: "2 of 4", owner: "Zen" },
          { id: "coastal-remaps", supplier: "Coastal Remaps", domain: "Pending", gateway: "Pending", prices: "Pending", job: "Waiting", progress: "1 of 4", owner: "Rony" },
          { id: "map-masters", supplier: "Map Masters", domain: "Verified", gateway: "Verified", prices: "Set", job: "Received", progress: "4 of 4", owner: "Zen" },
        ],
      },
      {
        label: "Complete",
        columns: [
          { key: "supplier", label: "Supplier", type: "sub" },
          { key: "completed", label: "Completed" },
          { key: "days", label: "Days to launch", type: "num" },
          { key: "owner", label: "Owner" },
        ],
        rows: [
          { supplier: "Zen Tune", completed: "2026-11-18", days: 2, owner: "Rony" },
          { supplier: "OBD Coding", completed: "2026-11-24", days: 3, owner: "Zen" },
        ],
      },
    ],
  },

  catalogue: {
    title: "File services catalogue",
    kicker: "Platform",
    intro: "The master list of tuning options suppliers copy into their own price list.",
    primary: { label: "New service", icon: "plus" },
    actions: [
      { icon: "pencil", label: "Edit" },
      { icon: "copy", label: "Duplicate" },
      { icon: "trash", label: "Archive", tone: "danger" },
    ],
    tabs: [
      {
        label: "Tuning options",
        columns: [
          { key: "service", label: "Service", type: "sub" },
          { key: "group", label: "Group" },
          { key: "suggested", label: "Suggested price" },
          { key: "suppliers", label: "Suppliers using", type: "num" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { service: "Stage 1 remap", group: "Performance", suggested: "A$180.00", suppliers: 14, status: "Active" },
          { service: "Stage 2 remap", group: "Performance", suggested: "A$320.00", suppliers: 11, status: "Active" },
          { service: "DTC off", group: "Diagnostics", suggested: "A$60.00", suppliers: 9, status: "Active" },
          { service: "EGR delete", group: "Emissions", suggested: "A$120.00", suppliers: 8, status: "Active" },
          { service: "DPF removal", group: "Emissions", suggested: "A$150.00", suppliers: 6, status: "Review" },
          { service: "AdBlue off", group: "Emissions", suggested: "A$180.00", suppliers: 4, status: "Active" },
        ],
      },
    ],
  },

  wallets: {
    title: "Credits & wallets",
    kicker: "Billing",
    intro: "Dealer balances across every supplier, with manual top-ups and deductions.",
    primary: { label: "Manual top-up", icon: "plus" },
    actions: [
      { icon: "eye", label: "Ledger" },
      { icon: "plus", label: "Top up" },
      { icon: "trash", label: "Deduct", tone: "danger" },
    ],
    tabs: [
      {
        label: "Dealer wallets",
        columns: [
          { key: "dealer", label: "Dealer", type: "sub" },
          { key: "supplier", label: "Supplier" },
          { key: "balance", label: "Balance", type: "num" },
          { key: "used", label: "Used this month", type: "num" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { dealer: "sam@torquelab.uk", supplier: "Zen Tune", balance: 34, used: 16, status: "Active" },
          { dealer: "lee@mapmasters.co.za", supplier: "OBD Coding", balance: 8, used: 22, status: "Low balance" },
          { dealer: "info@dieseldyn.co.nz", supplier: "Zen Tune", balance: 0, used: 4, status: "Empty" },
          { dealer: "daz@coastalremaps.au", supplier: "OBD Coding", balance: 51, used: 9, status: "Active" },
        ],
      },
      {
        label: "Ledger",
        columns: [
          { key: "when", label: "When" },
          { key: "dealer", label: "Dealer" },
          { key: "kind", label: "Entry" },
          { key: "amount", label: "Credits", type: "num" },
          { key: "by", label: "By" },
        ],
        rows: [
          { when: "Today 09:12", dealer: "sam@torquelab.uk", kind: "Manual top-up", amount: 20, by: "Rony" },
          { when: "Today 08:40", dealer: "lee@mapmasters.co.za", kind: "File job", amount: -1, by: "System" },
          { when: "Yesterday", dealer: "daz@coastalremaps.au", kind: "Refund", amount: 2, by: "Zen" },
        ],
      },
      {
        key: "credit-packages",
        label: "Credit packages",
        columns: [
          { key: "pack", label: "Package" },
          { key: "credits", label: "Credits", type: "num" },
          { key: "price", label: "Price" },
          { key: "status", label: "Status", type: "status" },
        ],
        rows: [
          { id: "starter-10", pack: "Starter 10", credits: 10, price: "A$250.00", status: "Active" },
          { id: "workshop-50", pack: "Workshop 50", credits: 50, price: "A$1,100.00", status: "Active" },
          { id: "group-200", pack: "Group 200", credits: 200, price: "A$4,000.00", status: "Active" },
        ],
      },
    ],
  },

  security: {
    title: "Security",
    kicker: "System",
    intro: "Logins, 2FA coverage, blocked addresses and every time staff acted as a supplier.",
    blocks: [
      {
        type: "tiles",
        items: [
          { label: "Staff with 2FA", value: "5 of 7", tone: "amber", icon: "shield" },
          { label: "Failed logins (24h)", value: "11", tone: "red", icon: "alert" },
          { label: "Blocked IPs", value: "6", tone: "grey", icon: "shield" },
          { label: "Impersonations (7d)", value: "9", tone: "blue", icon: "users" },
        ],
      },
      {
        type: "table",
        title: "Impersonation log",
        columns: [
          { key: "when", label: "When" },
          { key: "staff", label: "Staff" },
          { key: "supplier", label: "Acted as" },
          { key: "reason", label: "Reason" },
          { key: "ip", label: "IP" },
        ],
        rows: [
          { when: "Today 08:55", staff: "Rony Mia", supplier: "Zen Tune", reason: "Portal not loading", ip: "103.42.11.7" },
          { when: "Yesterday 17:20", staff: "Zen El-Kabbout", supplier: "OBD Coding", reason: "Invoice query", ip: "110.33.8.19" },
          { when: "Yesterday 11:02", staff: "Rony Mia", supplier: "Diesel Dynamics", reason: "Domain check", ip: "103.42.11.7" },
        ],
      },
      {
        type: "table",
        title: "Recent logins",
        columns: [
          { key: "when", label: "When" },
          { key: "who", label: "Account" },
          { key: "result", label: "Result", type: "status" },
          { key: "ip", label: "IP" },
        ],
        rows: [
          { when: "Today 09:04", who: "rony@tunerscloud.com", result: "Success", ip: "103.42.11.7" },
          { when: "Today 07:41", who: "admin@unknown", result: "Failed", ip: "45.155.20.9" },
          { when: "Yesterday 22:15", who: "zen@tunerscloud.com", result: "Success", ip: "110.33.8.19" },
        ],
      },
    ],
  },
};
