<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord, saveRecord } from "../store.js";

const route = useRoute();
const router = useRouter();
const invoice = computed(() => findRecord("invoices", route.params.id));

function setStatus(status) {
  saveRecord("invoices", route.params.id, { status });
}
</script>

<template>
  <div v-if="invoice" class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">Invoice {{ invoice.no }}</h1>
        <p class="text-sm text-slate-500">{{ invoice.supplier }} · issued {{ invoice.issued }} · due {{ invoice.due }}</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <button class="btn btn-light" type="button" @click="router.push('/invoices')">Back</button>
        <button class="btn btn-light" type="button" @click="setStatus('Paid')">Mark paid</button>
        <button class="btn btn-light" type="button" @click="setStatus('Overdue')">Mark overdue</button>
        <button class="btn btn-brand" type="button" @click="router.push(`/invoices/${invoice.id}/edit`)">
          <Icon name="pencil" :size="15" /> Edit
        </button>
      </div>
    </div>

    <div class="grid gap-3 lg:grid-cols-3">
      <div class="card lg:col-span-2">
        <div class="card-header"><span class="font-semibold">Summary</span></div>
        <div class="space-y-2 p-4 text-sm">
          <div class="flex justify-between border-b border-black/5 py-1"><span class="text-slate-500">Supplier</span><span class="font-medium">{{ invoice.supplier }}</span></div>
          <div class="flex justify-between border-b border-black/5 py-1"><span class="text-slate-500">Amount</span><span class="font-medium">{{ invoice.amount }}</span></div>
          <div class="flex justify-between border-b border-black/5 py-1"><span class="text-slate-500">Tax</span><span class="font-medium">{{ invoice.tax }}</span></div>
          <div class="flex justify-between py-1"><span class="text-slate-500">Status</span><span class="pill pill-green">{{ invoice.status }}</span></div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><span class="font-semibold">Actions</span></div>
        <div class="space-y-2 p-4 text-sm">
          <button class="btn btn-light w-full" type="button" @click="setStatus('Paid')">Record payment</button>
          <button class="btn btn-light w-full" type="button" @click="setStatus('Sent')">Resend invoice</button>
          <button class="btn btn-light w-full" type="button" @click="router.push(`/invoices/${invoice.id}/edit`)">Add credit note</button>
        </div>
      </div>
    </div>
  </div>
  <p v-else class="text-sm text-slate-500">That invoice no longer exists.</p>
</template>
