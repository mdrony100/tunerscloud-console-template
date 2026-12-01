<script setup>
import { computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord, saveRecord } from "../store.js";

const route = useRoute();
const router = useRouter();
const ref = computed(() => String(route.params.ref));
const tx = computed(() => findRecord("transactions", ref.value));

const money = (cents) =>
  `A$${(Math.abs(Number(cents) || 0) / 100).toLocaleString("en-AU", { minimumFractionDigits: 2 })}`;

const gateway = computed(() => (ref.value.startsWith("pi_") || ref.value.startsWith("re_") ? "Stripe" : "PayPal"));
const feeCents = computed(() => Math.round((parseFloat(String(tx.value?.fee ?? "0").replace(/[^0-9.]/g, "")) || 0) * 100));
const net = computed(() => (Number(tx.value?.amount) || 0) - feeCents.value);

function print() {
  window.print();
}

function retry() {
  saveRecord("transactions", ref.value, { status: "Retrying" });
}

onMounted(() => {
  if (route.query.print) setTimeout(print, 350);
});
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-2 print:hidden">
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Billing</p>
        <h1 class="text-xl font-semibold text-slate-800">Transaction <span class="font-mono text-base">{{ ref }}</span></h1>
        <p class="text-sm text-slate-500">Charge, refund or payout as recorded by the gateway.</p>
      </div>
      <div class="flex items-center gap-2">
        <RouterLink class="btn btn-light" to="/transactions"><Icon name="chevron" :size="15" /> Back</RouterLink>
        <button class="btn btn-light" type="button" @click="retry"><Icon name="refresh" :size="15" /> Retry</button>
        <button class="btn btn-brand" type="button" @click="print"><Icon name="download" :size="15" /> Download PDF</button>
      </div>
    </div>

    <div v-if="!tx" class="card"><div class="card-body py-12 text-center text-sm text-slate-500">That transaction is not in this demo set.</div></div>

    <div v-else class="grid gap-3 lg:grid-cols-3">
      <div class="card lg:col-span-2">
        <div class="card-header flex items-center justify-between">
          <span class="font-semibold">Receipt</span>
          <span class="pill" :class="'pill-' + (tx.status === 'Failed' ? 'red' : tx.status === 'Refunded' ? 'amber' : 'green')">{{ tx.status }}</span>
        </div>
        <div class="card-body space-y-4">
          <div class="flex items-start justify-between border-b border-slate-100 pb-3">
            <div>
              <p class="text-xs uppercase tracking-wide text-slate-500">Amount</p>
              <p class="text-2xl font-semibold text-slate-800">{{ money(tx.amount) }}</p>
              <p class="text-xs text-slate-500">{{ tx.kind }} · {{ tx.when }}</p>
            </div>
            <div class="text-right text-xs text-slate-500">
              <p class="font-semibold text-slate-700">TunersCloud Pty Ltd</p>
              <p>ABN 00 000 000 000</p>
              <p>support@tunerscloud.com</p>
            </div>
          </div>
          <dl class="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            <div class="flex justify-between border-b border-dashed border-slate-100 py-1"><dt class="text-slate-500">Reference</dt><dd class="font-mono">{{ tx.ref }}</dd></div>
            <div class="flex justify-between border-b border-dashed border-slate-100 py-1"><dt class="text-slate-500">Supplier</dt><dd>{{ tx.supplier }}</dd></div>
            <div class="flex justify-between border-b border-dashed border-slate-100 py-1"><dt class="text-slate-500">Gateway</dt><dd>{{ gateway }}</dd></div>
            <div class="flex justify-between border-b border-dashed border-slate-100 py-1"><dt class="text-slate-500">Type</dt><dd>{{ tx.kind }}</dd></div>
            <div class="flex justify-between border-b border-dashed border-slate-100 py-1"><dt class="text-slate-500">Fee</dt><dd>{{ tx.fee }}</dd></div>
            <div class="flex justify-between border-b border-dashed border-slate-100 py-1"><dt class="text-slate-500">Net to supplier</dt><dd>{{ money(net) }}</dd></div>
          </dl>
          <p class="text-xs text-slate-500">GST included where applicable. Amounts in AUD. This receipt is generated from the platform ledger.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><span class="font-semibold">Timeline</span></div>
        <div class="card-body space-y-3 text-sm">
          <div v-for="step in ['Created', 'Authorised', tx.status === 'Failed' ? 'Declined' : 'Captured', tx.kind === 'Refund' ? 'Refunded' : tx.kind === 'Payout' ? 'Paid out' : 'Settled']" :key="step" class="flex items-center gap-2">
            <span class="h-2 w-2 rounded-full bg-brand"></span>
            <span>{{ step }}</span>
            <span class="ml-auto text-xs text-slate-400">{{ tx.when }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
