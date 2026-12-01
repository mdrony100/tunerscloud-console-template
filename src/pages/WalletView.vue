<script setup>
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord, saveRecord } from "../store.js";

const route = useRoute();
const router = useRouter();
const wallet = computed(() => findRecord("wallets", route.params.id));
const modal = ref(route.query.topup ? "topup" : route.query.deduct ? "deduct" : "");
const amount = ref("");
const reason = ref("");
const flash = ref("");

const history = computed(() => {
  const base = wallet.value;
  if (!base) return [];
  return [
    { at: "2026-11-29 08:12", kind: "Top-up", amount: 50, note: "Stripe payment" },
    { at: "2026-11-27 11:03", kind: "Job charge", amount: -12, note: "Stage 2 file" },
    { at: "2026-11-24 19:40", kind: "Job charge", amount: -4, note: "DTC off" },
  ];
});

function apply(sign) {
  const value = Number(amount.value);
  if (!value || value <= 0 || !wallet.value) {
    flash.value = "Enter an amount greater than zero.";
    return;
  }
  saveRecord("wallets", wallet.value.id, {
    balance: Number(wallet.value.balance) + sign * value,
    status: Number(wallet.value.balance) + sign * value > 0 ? "Active" : "Empty",
  });
  flash.value = `${sign > 0 ? "Topped up" : "Deducted"} A$${value.toFixed(2)} for ${wallet.value.dealer}.`;
  modal.value = "";
  amount.value = "";
  reason.value = "";
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Billing</p>
        <h1 class="text-xl font-semibold text-slate-800">{{ wallet ? wallet.dealer : "Wallet not found" }}</h1>
        <p class="text-sm text-slate-500">Dealer credit balance and ledger for {{ wallet ? wallet.supplier : "this supplier" }}.</p>
      </div>
      <RouterLink to="/wallets" class="btn btn-light"><Icon name="chevron" :size="15" /> Back to wallets</RouterLink>
    </div>

    <div v-if="!wallet" class="card"><div class="card-body p-6 text-sm text-slate-500">This wallet no longer exists.</div></div>

    <template v-else>
      <div class="grid gap-3 sm:grid-cols-3">
        <div class="card"><div class="card-body p-4">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Balance</p>
          <p class="mt-1 text-2xl font-semibold text-slate-800">A${{ Number(wallet.balance).toFixed(2) }}</p>
          <p class="mt-1 text-xs text-slate-500">Credits available to this dealer</p>
        </div></div>
        <div class="card"><div class="card-body p-4">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Used this month</p>
          <p class="mt-1 text-2xl font-semibold text-slate-800">{{ wallet.used }}</p>
          <p class="mt-1 text-xs text-slate-500">Credits spent on jobs</p>
        </div></div>
        <div class="card"><div class="card-body p-4">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Status</p>
          <p class="mt-2"><span class="pill" :class="wallet.status === 'Active' ? 'pill-green' : wallet.status === 'Low balance' ? 'pill-amber' : 'pill-red'">{{ wallet.status }}</span></p>
          <p class="mt-1 text-xs text-slate-500">Supplier: {{ wallet.supplier }}</p>
        </div></div>
      </div>

      <div class="card">
        <div class="card-header flex flex-wrap items-center justify-between gap-2">
          <span class="font-semibold">Ledger</span>
          <div class="flex gap-2">
            <button class="btn btn-light" type="button" @click="modal = 'deduct'"><Icon name="trash" :size="15" /> Deduct</button>
            <button class="btn btn-brand" type="button" @click="modal = 'topup'"><Icon name="plus" :size="15" /> Top up</button>
          </div>
        </div>
        <table class="w-full text-sm">
          <thead><tr class="border-b border-black/5 text-left text-xs uppercase tracking-wide text-slate-500">
            <th class="px-4 py-2">When</th><th class="px-4 py-2">Type</th><th class="px-4 py-2">Note</th><th class="px-4 py-2 text-right">Amount</th>
          </tr></thead>
          <tbody>
            <tr v-for="entry in history" :key="entry.at" class="border-b border-black/5">
              <td class="px-4 py-2 text-slate-600">{{ entry.at }}</td>
              <td class="px-4 py-2">{{ entry.kind }}</td>
              <td class="px-4 py-2 text-slate-600">{{ entry.note }}</td>
              <td class="px-4 py-2 text-right font-medium" :class="entry.amount > 0 ? 'text-emerald-600' : 'text-slate-700'">{{ entry.amount > 0 ? '+' : '' }}A${{ Math.abs(entry.amount).toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>


    <div v-if="modal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div class="card w-full max-w-md">
        <div class="card-header"><span class="font-semibold">{{ modal === "topup" ? "Manual top-up" : "Deduct credits" }}</span></div>
        <div class="space-y-3 p-4">
          <label class="block"><span class="label">Amount (AUD)</span>
            <input v-model="amount" class="input" type="number" min="1" step="1" placeholder="50">
          </label>
          <label class="block"><span class="label">Reason</span>
            <input v-model="reason" class="input" type="text" placeholder="Bank transfer received">
          </label>
          <p class="text-xs text-slate-500">{{ modal === "topup" ? "Adds credits to the dealer wallet straight away." : "Deducts credits from the dealer wallet straight away." }}</p>
        </div>
        <div class="flex justify-end gap-2 border-t border-black/5 p-3">
          <button class="btn btn-light" type="button" @click="modal = ''">Cancel</button>
          <button class="btn btn-brand" type="button" @click="apply(modal === 'topup' ? 1 : -1)">
            {{ modal === "topup" ? "Add credits" : "Deduct credits" }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="flash" class="rounded-lg bg-[#343a40] px-4 py-2 text-sm text-white">{{ flash }}</div>
  </div>
</template>
