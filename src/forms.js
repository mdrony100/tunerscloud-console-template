export const forms = {
  suppliers: {
    title: "supplier",
    subtitle: "Tenant details, plan and billing state. The supplier sees the same workspace.",
    fields: [
      { key: "slug", label: "Workspace slug", type: "text", placeholder: "torquehaus", required: true },
      { key: "company", label: "Company name", type: "text", placeholder: "Torquehaus Tuning", required: true },
      { key: "plan", label: "Plan", type: "select", options: ["Starter", "Workshop", "Group", "Enterprise"] },
      { key: "status", label: "Status", type: "select", options: ["Active", "Trial", "Past due", "Suspended", "Cancelled", "Setup"] },
      { key: "dealers", label: "Dealers", type: "number", placeholder: "0" },
      { key: "mrr", label: "MRR", type: "text", placeholder: "A$0.00" },
      { key: "notes", label: "Internal notes", type: "textarea", placeholder: "Only staff can see this." },
    ],
  },
  dealers: {
    title: "dealer",
    subtitle: "A dealer belongs to one supplier and spends that supplier's credits.",
    fields: [
      { key: "email", label: "Email", type: "text", placeholder: "dealer@workshop.com", required: true },
      { key: "name", label: "Name", type: "text", placeholder: "Workshop contact" },
      { key: "supplier", label: "Supplier", type: "text", placeholder: "torquehaus", required: true },
      { key: "status", label: "Status", type: "select", options: ["Active", "Invited", "Suspended", "Disabled"] },
      { key: "credits", label: "Credits", type: "number", placeholder: "0" },
      { key: "notes", label: "Internal notes", type: "textarea", placeholder: "Why this dealer exists, who asked for it." },
    ],
  },
  leads: {
    title: "lead",
    subtitle: "Trial sign-ups, demo requests and abandoned onboarding, so no lead gets lost.",
    fields: [
      { key: "company", label: "Company", type: "text", placeholder: "Torquehaus Tuning", required: true },
      { key: "name", label: "Contact name", type: "text", placeholder: "Who asked" },
      { key: "email", label: "Email", type: "text", placeholder: "name@company.com", required: true },
      { key: "source", label: "Source", type: "select", options: ["Trial sign-up", "Demo request", "Referral", "Event", "Cold outreach"] },
      { key: "stage", label: "Stage", type: "select", options: ["New", "Contacted", "Demo booked", "Trial running", "Onboarding", "Won", "Lost", "Abandoned"] },
      { key: "owner", label: "Owner", type: "text", placeholder: "Rony" },
      { key: "followUp", label: "Next follow-up", type: "date" },
      { key: "notes", label: "Notes", type: "textarea", placeholder: "What they need, what was promised." },
    ],
  },
  onboarding: {
    title: "onboarding",
    subtitle: "The four steps every new supplier has to clear before their first job lands.",
    fields: [
      { key: "supplier", label: "Supplier", type: "text", placeholder: "torquehaus", required: true },
      { key: "domain", label: "Domain connected", type: "checkbox" },
      { key: "gateway", label: "Gateway added", type: "checkbox" },
      { key: "prices", label: "Prices set", type: "checkbox" },
      { key: "firstJob", label: "First job received", type: "checkbox" },
      { key: "owner", label: "Owner", type: "text", placeholder: "Rony" },
      { key: "notes", label: "Blockers", type: "textarea", placeholder: "What is stopping them." },
    ],
  },
  changelog: {
    title: "entry",
    subtitle: "What shipped, what is planned and what suppliers have asked for.",
    fields: [
      { key: "title", label: "Title", type: "text", placeholder: "Dealer credits now show a running balance", required: true },
      { key: "type", label: "Type", type: "select", options: ["Changelog", "Roadmap", "Feature request"] },
      { key: "audience", label: "Audience", type: "select", options: ["All suppliers", "Dealers", "Both", "Internal"] },
      { key: "status", label: "Status", type: "select", options: ["Shipped", "Planned", "In progress", "Under review", "Declined"] },
      { key: "body", label: "Details", type: "textarea", placeholder: "What changed and why it matters." },
    ],
  },
  invoices: {
    title: "invoice",
    subtitle: "Raise a manual invoice or change one that has already been issued.",
    fields: [
      { key: "no", label: "Invoice number", type: "text", placeholder: "INV-2049", required: true },
      { key: "supplier", label: "Supplier", type: "text", placeholder: "torquehaus", required: true },
      { key: "amount", label: "Amount", type: "text", placeholder: "A$99.00" },
      { key: "tax", label: "Tax", type: "select", options: ["GST 10%", "VAT 20%", "GST 15%", "No tax"] },
      { key: "issued", label: "Issued", type: "date" },
      { key: "due", label: "Due", type: "date" },
      { key: "status", label: "Status", type: "select", options: ["Draft", "Sent", "Paid", "Overdue", "Void", "Refunded"] },
      { key: "notes", label: "Notes", type: "textarea", placeholder: "Visible on the PDF." },
    ],
  },
};

export default forms;
