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
