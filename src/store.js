import { reactive } from "vue";
import { all as pages } from "./registry.js";

const seed = pages.tickets?.tabs?.[0]?.rows ?? [];

let counter = 2842;

function threadFor(row) {
  return [
    {
      from: row.supplier,
      role: "supplier",
      at: row.updated,
      body: `${row.subject}. This is blocking work in the workshop today, can someone take a look?`,
    },
    {
      from: "Rony Mia",
      role: "staff",
      at: "1 h ago",
      body: "Thanks for flagging. I can see the account on our side and I am checking the logs now.",
    },
  ];
}

export const tickets = reactive(
  seed.map((row, index) => ({
    id: row.ref,
    ref: row.ref,
    subject: row.subject ?? row.title ?? "Support request",
    supplier: row.supplier,
    priority: row.priority,
    status: row.status,
    updated: row.updated,
    assignee: index % 2 === 0 ? "Rony Mia" : "Zen El-Kabbout",
    requester: `support@${row.supplier}.test`,
    category: index % 2 === 0 ? "Billing" : "Widgets",
    messages: threadFor(row),
  })),
);

export function findTicket(id) {
  return tickets.find((ticket) => ticket.id === id) ?? null;
}

export function addTicket(payload) {
  const ticket = {
    id: `TC-${counter++}`,
    ref: `TC-${counter - 1}`,
    subject: payload.subject,
    supplier: payload.supplier,
    priority: payload.priority,
    status: "Open",
    updated: "just now",
    assignee: payload.assignee,
    requester: `support@${payload.supplier}.test`,
    category: payload.category,
    messages: [
      {
        from: payload.supplier,
        role: "supplier",
        at: "just now",
        body: payload.body,
      },
    ],
  };
  tickets.unshift(ticket);
  return ticket;
}

export function updateTicket(id, patch) {
  const ticket = findTicket(id);
  if (!ticket) return null;
  Object.assign(ticket, patch, { updated: "just now" });
  return ticket;
}

export function removeTicket(id) {
  const index = tickets.findIndex((ticket) => ticket.id === id);
  if (index >= 0) tickets.splice(index, 1);
}

export function addReply(id, body, from = "Rony Mia") {
  const ticket = findTicket(id);
  if (!ticket) return;
  ticket.messages.push({ from, role: "staff", at: "just now", body });
  ticket.updated = "just now";
  if (ticket.status === "Open") ticket.status = "Waiting";
}

export const suppliers = [
  "torquehaus",
  "remapworks",
  "diesel-lab",
  "apex-tuning",
  "boostwerks",
  "nordic-flash",
];

export const staff = ["Rony Mia", "Zen El-Kabbout", "Ash Patel"];

import { reactive as reactiveRecords } from "vue";
import { all as allPages } from "./registry.js";
import { tree, makeName, modelName, yearName } from "./hierarchy.js";

export const RECORD_PAGES = ["suppliers", "dealers", "leads", "onboarding", "changelog", "invoices"];
export const records = reactiveRecords({});

for (const key of RECORD_PAGES) {
  const seed = allPages[key]?.tabs?.[0]?.rows ?? [];
  records[key] = seed.map((row) => ({ ...row, id: row.id ?? row.no ?? row.slug ?? row.email ?? row.ref ?? row.title }));
}

export function rowsFor(key) {
  return records[key] ?? [];
}

export function findRecord(key, id) {
  return (records[key] ?? []).find((row) => String(row.id) === String(id)) ?? null;
}

export function saveRecord(key, id, data) {
  const list = records[key] ?? (records[key] = []);
  if (id) {
    const index = list.findIndex((row) => String(row.id) === String(id));
    if (index >= 0) list[index] = { ...list[index], ...data };
    return String(id);
  }
  const next = data.id || data.slug || data.email || data.code || data.title || `new-${list.length + 1}`;
  const clean = String(next).toLowerCase().replace(/[^a-z0-9]+/g, "-");
  list.unshift({ ...data, id: clean });
  return clean;
}

export function removeRecord(key, id) {
  const list = records[key] ?? [];
  const index = list.findIndex((row) => String(row.id) === String(id));
  if (index >= 0) list.splice(index, 1);
}

records.subscriptions = (allPages.billing?.tabs?.[0]?.rows ?? []).map((row, index) => ({ ...row, id: `sub-${index + 1}` }));
records.coupons = (allPages.coupons?.tabs?.[0]?.rows ?? []).map((row, index) => ({ ...row, id: row.code ?? `coupon-${index + 1}` }));

const txRows = (allPages.transactions?.tabs ?? []).flatMap((tab) => tab.rows ?? []);
records.transactions = txRows
  .filter((row, index) => txRows.findIndex((other) => other.ref === row.ref) === index)
  .map((row) => ({ ...row, id: row.ref }));

records.wallets = (allPages.wallets?.tabs?.[0]?.rows ?? []).map((row) => ({
  ...row,
  id: String(row.dealer).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
}));

records.widgets = (allPages.widgets?.tabs?.[0]?.rows ?? []).map((row, index) => ({
  ...row,
  id: `${String(row.name).toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
}));

records.vehicles = tree.engines.map((row) => ({
  id: `${makeName(row.makeId)}-${modelName(row.modelId)}-${yearName(row.yearId)}-${row.name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  make: makeName(row.makeId),
  model: modelName(row.modelId),
  year: yearName(row.yearId),
  engine: row.name,
  power: row.stage1.power,
  torque: row.stage1.torque,
  gainPower: row.stage1.gainPower,
  gainTorque: row.stage1.gainTorque,
  stage1: row.stage1,
  stage2: row.stage2,
  status: row.status,
}));

records.flags = (allPages.flags?.tabs?.[0]?.rows ?? []).map((row) => ({
  ...row,
  id: row.flag,
  description: "Rolled out from the TunersCloud console.",
}));

records.services = (allPages.catalogue?.tabs?.[0]?.rows ?? []).map((row) => ({ ...row, id: row.service }));
records.packages = (allPages.wallets?.tabs?.find((tab) => tab.key === "credit-packages")?.rows ?? []).map((row) => ({ ...row, id: row.id || row.pack }));

records.announcements = (allPages.announcements?.tabs?.[0]?.rows ?? []).map((row) => ({
  ...row,
  id: row.title,
  body: "Rolled out from the TunersCloud console.",
}));
records.changelog = (allPages.announcements?.tabs?.[1]?.rows ?? []).map((row) => ({
  ...row,
  id: row.title,
  body: "Included in this release.",
}));

records.currencies = (allPages.localisation?.tabs?.[0]?.rows ?? []).map((row) => ({ ...row, id: row.code, autoUpdate: true }));
records.languages = (allPages.localisation?.tabs?.[1]?.rows ?? []).map((row) => ({ ...row, id: row.language }));
records.taxRules = (allPages.localisation?.tabs?.[2]?.rows ?? []).map((row) => ({ ...row, id: row.country }));

records.policies = (allPages.legal?.tabs?.[0]?.rows ?? []).map((row) => ({
  ...row,
  id: `${row.page}-${row.version}`,
  body: `${row.page} (${row.version}). Published from the TunersCloud console.`,
}));
records.gdpr = (allPages.legal?.tabs?.[1]?.rows ?? []).map((row) => ({ ...row, id: row.who }));
