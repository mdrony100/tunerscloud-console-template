<script setup>
import { computed, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord, saveRecord } from "../store.js";

const props = defineProps({ kind: { type: String, required: true } });
const route = useRoute();
const router = useRouter();
const store = computed(() => (props.kind === "language" ? "languages" : props.kind === "tax" ? "taxRules" : "currencies"));
const editingId = route.params.id;
const existing = editingId ? findRecord(store.value, editingId) : null;

const form = reactive({
  code: existing?.code ?? "",
  rate: existing?.rate ?? 1,
  language: existing?.language ?? "",
  coverage: existing?.coverage ?? "0%",
  country: existing?.country ?? "",
  scheme: existing?.scheme ?? "GST",
  updated: existing?.updated ?? "Base",
  status: existing?.status ?? "Active",
  autoUpdate: existing?.autoUpdate ?? true,
});
const errors = reactive({});

const title = computed(() => (props.kind === "language" ? "language" : props.kind === "tax" ? "tax rule" : "currency"));

function save() {
  const key = props.kind === "language" ? form.language : props.kind === "tax" ? form.country : form.code;
  errors.key = key.trim() ? "" : `Enter the ${props.kind === "language" ? "language" : props.kind === "tax" ? "country" : "currency code"}.`;
  if (errors.key) return;
  const payload = props.kind === "language"
    ? { language: form.language.trim(), coverage: form.coverage, status: form.status }
    : props.kind === "tax"
      ? { country: form.country.trim(), rate: form.rate, scheme: form.scheme, status: form.status }
      : { code: form.code.trim().toUpperCase(), rate: Number(form.rate || 1), updated: form.updated || "Today", status: form.status, autoUpdate: form.autoUpdate };
  const id = saveRecord(store.value, editingId, { ...payload, id: editingId || key });
  router.push("/localisation");
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">Edit {{ title }}</h1>
        <p class="text-sm text-slate-500">
          <template v-if="kind === 'currency'">Rate is how many AUD one unit of this currency is worth.</template>
          <template v-else-if="kind === 'language'">Coverage is how much of the portal and widget strings are translated.</template>
          <template v-else>Applied to supplier invoices and dealer receipts in this country.</template>
        </p>
      </div>
      <RouterLink to="/localisation" class="btn btn-light"><Icon name="chevron" :size="15" /> Back</RouterLink>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Details</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
        <label v-if="kind === 'currency'" class="block">
          <span class="label">Currency code</span>
          <input v-model="form.code" class="input" type="text" maxlength="3" placeholder="GBP">
          <span v-if="errors.key" class="mt-1 block text-xs text-red-600">{{ errors.key }}</span>
        </label>
        <label v-if="kind === 'language'" class="block">
          <span class="label">Language</span>
          <input v-model="form.language" class="input" type="text" placeholder="German">
          <span v-if="errors.key" class="mt-1 block text-xs text-red-600">{{ errors.key }}</span>
        </label>
        <label v-if="kind === 'tax'" class="block">
          <span class="label">Country</span>
          <input v-model="form.country" class="input" type="text" placeholder="Australia">
          <span v-if="errors.key" class="mt-1 block text-xs text-red-600">{{ errors.key }}</span>
        </label>

        <label v-if="kind === 'currency'" class="block">
          <span class="label">Rate to AUD</span>
          <input v-model.number="form.rate" class="input" type="number" step="0.0001" min="0">
          <span class="help">1 unit of this currency in AUD.</span>
        </label>
        <label v-if="kind === 'language'" class="block">
          <span class="label">Translated</span>
          <input v-model="form.coverage" class="input" type="text" placeholder="92%">
        </label>
        <label v-if="kind === 'tax'" class="block">
          <span class="label">Rate</span>
          <input v-model="form.rate" class="input" type="text" placeholder="10%">
        </label>
        <label v-if="kind === 'tax'" class="block">
          <span class="label">Scheme</span>
          <select v-model="form.scheme" class="input">
            <option>GST</option><option>VAT</option><option>Sales tax</option><option>None</option>
          </select>
        </label>

        <label class="block">
          <span class="label">Status</span>
          <select v-model="form.status" class="input">
            <option>Active</option><option>Review</option><option>Paused</option><option>Draft</option>
          </select>
        </label>
        <label v-if="kind === 'currency'" class="block">
          <span class="label">Updated</span>
          <input v-model="form.updated" class="input" type="text" placeholder="Today 06:00">
        </label>
        <label v-if="kind === 'currency'" class="flex items-center gap-2 pt-5 text-sm text-slate-700">
          <input v-model="form.autoUpdate" type="checkbox" class="checkbox">
          Sync rate automatically every morning
        </label>
      </div>
    </div>

    <div class="flex justify-end gap-2">
      <RouterLink to="/localisation" class="btn btn-light">Cancel</RouterLink>
      <button class="btn btn-brand" type="button" @click="save">Save changes</button>
    </div>
  </div>
</template>
