<script setup>
import { ref } from "vue";
import Icon from "../components/Icon.vue";
import { audit, staff } from "../data.js";

const tab = ref("staff");
const tabs = [
  { key: "staff", label: "Staff & roles" },
  { key: "gateways", label: "Payment gateways" },
  { key: "email", label: "Email templates" },
  { key: "audit", label: "Audit log" },
];
const rolePill = { Owner: "pill-orange", Admin: "pill-blue", Billing: "pill-green", Support: "pill-amber", "Read-only": "pill-grey" };
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap gap-1 border-b border-black/10">
      <button
        v-for="item in tabs"
        :key="item.key"
        type="button"
        class="-mb-px border-b-2 px-3 py-2 text-sm font-semibold"
        :class="tab === item.key ? 'border-brand text-brand' : 'border-transparent text-slate-500 hover:text-slate-700'"
        @click="tab = item.key"
      >
        {{ item.label }}
      </button>
    </div>

    <div v-if="tab === 'staff'" class="card">
      <div class="card-header">
        <h2 class="card-title">Staff</h2>
        <button class="btn btn-brand" type="button"><Icon name="plus" :size="14" /> Invite staff</button>
      </div>
      <div class="overflow-x-auto">
        <table class="table">
          <thead><tr><th>Name</th><th>Role</th><th>2FA</th><th>Last active</th><th class="w-32 text-right">Actions</th></tr></thead>
          <tbody>
            <tr v-for="row in staff" :key="row.email">
              <td>
                <span class="block font-semibold text-slate-800">{{ row.name }}</span>
                <span class="block text-xs text-slate-500">{{ row.email }}</span>
              </td>
              <td><span :class="['pill', rolePill[row.role]]">{{ row.role }}</span></td>
              <td><span :class="['pill', row.twofa === 'On' ? 'pill-green' : 'pill-red']">{{ row.twofa }}</span></td>
              <td class="text-slate-500">{{ row.last }}</td>
              <td>
                <div class="flex justify-end gap-0.5">
                  <button class="icon-btn" type="button" title="Change role"><Icon name="pencil" :size="16" /></button>
                  <button class="icon-btn" type="button" title="Reset 2FA"><Icon name="shield" :size="16" /></button>
                  <button class="icon-btn is-danger" type="button" title="Deactivate"><Icon name="trash" :size="16" /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else-if="tab === 'gateways'" class="grid gap-4 lg:grid-cols-2">
      <div class="card">
        <div class="card-header"><h2 class="card-title">Stripe</h2><span class="pill pill-green">Connected</span></div>
        <div class="card-body space-y-3 text-sm">
          <label class="block">
            <span class="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Publishable key</span>
            <input class="w-full rounded-md border border-black/15 px-3 py-2 font-mono text-xs" value="pk_live_••••••••••••4f2a">
          </label>
          <label class="block">
            <span class="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Webhook secret</span>
            <input class="w-full rounded-md border border-black/15 px-3 py-2 font-mono text-xs" value="whsec_••••••••••8c1d">
          </label>
          <label class="flex items-center gap-2"><input type="checkbox" checked class="h-4 w-4 accent-brand"> Charge suppliers in AUD</label>
          <button class="btn btn-brand" type="button">Save gateway</button>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h2 class="card-title">Tax &amp; invoices</h2></div>
        <div class="card-body space-y-3 text-sm">
          <label class="block">
            <span class="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">GST rate</span>
            <input class="w-full rounded-md border border-black/15 px-3 py-2" value="10%">
          </label>
          <label class="block">
            <span class="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">ABN</span>
            <input class="w-full rounded-md border border-black/15 px-3 py-2" value="12 345 678 901">
          </label>
          <label class="flex items-center gap-2"><input type="checkbox" checked class="h-4 w-4 accent-brand"> Email a PDF with every invoice</label>
          <button class="btn btn-brand" type="button">Save invoicing</button>
        </div>
      </div>
    </div>

    <div v-else-if="tab === 'email'" class="card">
      <div class="card-header"><h2 class="card-title">Email templates</h2><button class="btn btn-light" type="button"><Icon name="plus" :size="14" /> New template</button></div>
      <table class="table">
        <thead><tr><th>Template</th><th>Subject</th><th>Updated</th><th class="w-24 text-right">Actions</th></tr></thead>
        <tbody>
          <tr v-for="row in [
            { name: 'Welcome', subject: 'Your TunersCloud workspace is ready', updated: '2 days ago' },
            { name: 'Trial ending', subject: 'Your trial ends in 3 days', updated: '1 week ago' },
            { name: 'Payment failed', subject: 'We could not take your payment', updated: '1 week ago' },
            { name: 'Domain verified', subject: 'Your domain is live', updated: '3 weeks ago' },
          ]" :key="row.name">
            <td class="font-medium text-slate-800">{{ row.name }}</td>
            <td class="text-slate-600">{{ row.subject }}</td>
            <td class="text-slate-500">{{ row.updated }}</td>
            <td>
              <div class="flex justify-end gap-0.5">
                <button class="icon-btn" type="button" title="Edit template"><Icon name="pencil" :size="16" /></button>
                <button class="icon-btn" type="button" title="Preview"><Icon name="eye" :size="16" /></button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="card">
      <div class="card-header"><h2 class="card-title">Audit log</h2><button class="btn btn-light" type="button"><Icon name="download" :size="14" /> Export CSV</button></div>
      <table class="table">
        <thead><tr><th>Actor</th><th>Action</th><th>Target</th><th>IP</th><th>When</th></tr></thead>
        <tbody>
          <tr v-for="row in audit" :key="row.when + row.action">
            <td class="font-medium text-slate-800">{{ row.actor }}</td>
            <td><code class="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">{{ row.action }}</code></td>
            <td class="text-slate-600">{{ row.target }}</td>
            <td class="font-mono text-xs text-slate-500">{{ row.ip }}</td>
            <td class="text-slate-500">{{ row.when }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
