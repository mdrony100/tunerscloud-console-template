<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRoute } from "vue-router";
import Icon from "../components/Icon.vue";
import { audit, staff as seedStaff } from "../data.js";
import { records, removeRecord, saveRecord } from "../store.js";

const route = useRoute();
const tab = ref(route.query.tab === "audit" ? "audit" : "staff");
watch(() => route.query.tab, (value) => {
  tab.value = value === "audit" ? "audit" : "staff";
});
const tabs = [
  { key: "staff", label: "Staff & roles" },
  { key: "audit", label: "Audit log" },
];
const rolePill = { Owner: "pill-orange", Admin: "pill-blue", Billing: "pill-green", Support: "pill-amber", "Read-only": "pill-grey" };

if (!records.staff) records.staff = seedStaff.map((row) => ({ ...row, id: row.email }));
const staffRows = computed(() => records.staff);
const auditRows = computed(() => records.audit ?? (records.audit = audit.map((row, index) => ({ ...row, id: `audit-${index}` }))));

const toast = ref("");
function flash(message) {
  toast.value = message;
  window.setTimeout(() => (toast.value = ""), 2400);
}

const dialog = reactive({ open: false, kind: "", title: "", subtitle: "", values: {}, error: "" });
const roles = ["Owner", "Admin", "Billing", "Support", "Read-only"];

function openInvite() {
  Object.assign(dialog, { open: true, kind: "invite", title: "Invite staff", subtitle: "They get an email invite and must set up 2FA before their first sign-in.", error: "", values: { name: "", email: "", role: "Support" } });
}
function openRole(row) {
  if (row.role === "Owner") return flash("The owner role cannot be changed.");
  Object.assign(dialog, { open: true, kind: "role", title: `Change role for ${row.name}`, subtitle: row.email, error: "", values: { id: row.id, role: row.role } });
}
function close() {
  dialog.open = false;
}
function submit() {
  if (dialog.kind === "invite") {
    const email = String(dialog.values.email || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return (dialog.error = "Enter a valid work email address.");
    if (records.staff.some((row) => row.email === email)) return (dialog.error = "That email already has console access.");
    saveRecord("staff", null, { name: String(dialog.values.name || email.split("@")[0]).trim(), email, role: dialog.values.role, twofa: "Pending", last: "never" });
    flash(`Invitation sent to ${email}.`);
    return close();
  }
  if (dialog.kind === "role") {
    saveRecord("staff", dialog.values.id, { role: dialog.values.role });
    flash(`Role updated to ${dialog.values.role}.`);
    return close();
  }
  close();
}
function reset2fa(row) {
  saveRecord("staff", row.id, { twofa: "Reset sent" });
  flash(`2FA reset link sent to ${row.email}.`);
}
function deactivate(row) {
  if (row.role === "Owner") return flash("The owner account cannot be deactivated.");
  if (!window.confirm(`Deactivate ${row.name}? They will be signed out.`)) return;
  removeRecord("staff", row.id);
  flash(`${row.name} deactivated and signed out.`);
}
function exportAudit() {
  const rows = auditRows.value;
  const head = "actor,action,target,ip,when";
  const body = rows.map((row) => [row.actor, row.action, row.target, row.ip, row.when].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([`${head}\n${body}`], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "audit-log.csv";
  link.click();
  URL.revokeObjectURL(link.href);
  flash("audit-log.csv downloaded.");
}
function twofaPill(value) {
  if (value === "On") return "pill-green";
  if (value === "Off") return "pill-red";
  return "pill-amber";
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap gap-1 border-b border-white/10">
      <button
        v-for="item in tabs"
        :key="item.key"
        type="button"
        class="-mb-px border-b-2 px-3 py-2 text-sm font-semibold"
        :class="tab === item.key ? 'border-white text-white' : 'border-transparent text-slate-400 hover:text-white'"
        @click="tab = item.key"
      >
        {{ item.label }}
      </button>
    </div>

    <div v-if="tab === 'staff'" class="card">
      <div class="card-header">
        <h2 class="card-title">Staff</h2>
        <button class="btn btn-brand" type="button" @click="openInvite"><Icon name="plus" :size="14" /> Invite staff</button>
      </div>
      <div class="overflow-x-auto">
        <table class="table">
          <thead><tr><th>Name</th><th>Role</th><th>2FA</th><th>Last active</th><th class="w-32 text-right">Actions</th></tr></thead>
          <tbody>
            <tr v-for="row in staffRows" :key="row.id">
              <td>
                <span class="block font-semibold text-white">{{ row.name }}</span>
                <span class="block text-xs text-slate-400">{{ row.email }}</span>
              </td>
              <td><span :class="['pill', rolePill[row.role]]">{{ row.role }}</span></td>
              <td><span :class="['pill', twofaPill(row.twofa)]">{{ row.twofa }}</span></td>
              <td class="text-slate-400">{{ row.last }}</td>
              <td>
                <div class="flex justify-end gap-0.5">
                  <button class="icon-btn" type="button" title="Change role" aria-label="Change role" @click="openRole(row)"><Icon name="pencil" :size="16" /></button>
                  <button class="icon-btn" type="button" title="Reset 2FA" aria-label="Reset 2FA" @click="reset2fa(row)"><Icon name="shield" :size="16" /></button>
                  <button class="icon-btn is-danger" type="button" title="Deactivate" aria-label="Deactivate" @click="deactivate(row)"><Icon name="trash" :size="16" /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else class="card">
      <div class="card-header"><h2 class="card-title">Audit log</h2><button class="btn btn-light" type="button" @click="exportAudit"><Icon name="download" :size="14" /> Export CSV</button></div>
      <table class="table">
        <thead><tr><th>Actor</th><th>Action</th><th>Target</th><th>IP</th><th>When</th></tr></thead>
        <tbody>
          <tr v-for="row in auditRows" :key="row.id">
            <td class="font-medium text-white">{{ row.actor }}</td>
            <td><code class="rounded bg-white/10 px-1.5 py-0.5 text-xs text-slate-200">{{ row.action }}</code></td>
            <td class="text-slate-300">{{ row.target }}</td>
            <td class="font-mono text-xs text-slate-400">{{ row.ip }}</td>
            <td class="text-slate-400">{{ row.when }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="dialog.open" class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4 pt-16" @click.self="close">
      <div class="card w-full max-w-lg">
        <div class="flex items-start justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div>
            <p class="font-semibold text-white">{{ dialog.title }}</p>
            <p class="text-xs text-slate-400">{{ dialog.subtitle }}</p>
          </div>
          <button class="icon-btn" type="button" title="Close" aria-label="Close" @click="close"><Icon name="x" :size="16" /></button>
        </div>
        <div class="space-y-3 px-4 py-4">
          <template v-if="dialog.kind === 'invite'">
            <label class="block"><span class="label">Full name</span><input v-model="dialog.values.name" class="input" type="text" placeholder="Sam Beale"></label>
            <label class="block"><span class="label">Work email</span><input v-model="dialog.values.email" class="input" type="email" placeholder="sam@tunerscloud.com"></label>
            <label class="block"><span class="label">Role</span>
              <select v-model="dialog.values.role" class="input" placeholder="Choose a role"><option v-for="role in roles" :key="role">{{ role }}</option></select>
            </label>
            <p class="help">2FA is required before their first sign-in.</p>
          </template>
          <template v-else-if="dialog.kind === 'role'">
            <label class="block"><span class="label">Role</span>
              <select v-model="dialog.values.role" class="input" placeholder="Choose a role"><option v-for="role in roles" :key="role">{{ role }}</option></select>
            </label>
            <p class="help">Abilities on /api/staff/* follow the role immediately.</p>
          </template>
          <p v-if="dialog.error" class="text-xs text-red-300">{{ dialog.error }}</p>
        </div>
        <div class="flex justify-end gap-2 border-t border-white/10 px-4 py-3">
          <button class="btn btn-light" type="button" @click="close">Cancel</button>
          <button class="btn btn-brand" type="button" @click="submit">
            {{ dialog.kind === 'invite' ? 'Send invite' : 'Save changes' }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="toast" class="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-[#343a40] px-4 py-2 text-sm text-white shadow-lg">{{ toast }}</div>
  </div>
</template>
