<script setup>
import { reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord, saveRecord } from "../store.js";

const route = useRoute();
const router = useRouter();
const editingId = route.params.id;
const existing = editingId ? findRecord("flags", editingId) : null;

const form = reactive({
  flag: existing?.flag ?? "",
  description: existing?.description ?? "",
  plans: existing?.plans ?? "All",
  suppliers: existing?.suppliers ?? 0,
  rollout: existing?.rollout ?? "0%",
  status: existing?.status ?? "Off",
  notes: existing?.notes ?? "",
});
const errors = reactive({});

function save() {
  errors.flag = form.flag.trim() ? "" : "Enter the flag key.";
  if (errors.flag) return;
  const payload = { ...form, flag: form.flag.trim(), rollout: `${String(form.rollout).replace("%", "")}%` };
  const id = saveRecord("flags", editingId, { ...payload, id: editingId || payload.flag });
  router.push(`/flags/${id}`);
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">{{ editingId ? "Edit flag" : "New flag" }}</h1>
        <p class="text-sm text-slate-500">Name the flag, choose who sees it, then set the rollout percentage.</p>
      </div>
      <RouterLink to="/flags" class="btn btn-light"><Icon name="chevron" :size="15" /> Back to flags</RouterLink>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Flag</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2">
        <label class="block">
          <span class="label">Flag key</span>
          <input v-model="form.flag" class="input" type="text" placeholder="widgets.rego">
          <span class="help">Dotted namespace, lowercase, no spaces.</span>
          <span v-if="errors.flag" class="mt-1 block text-xs text-red-600">{{ errors.flag }}</span>
        </label>
        <label class="block">
          <span class="label">Status</span>
          <select v-model="form.status" class="input">
            <option>On</option><option>Beta</option><option>Off</option>
          </select>
        </label>
        <label class="block sm:col-span-2">
          <span class="label">Description</span>
          <input v-model="form.description" class="input" type="text" placeholder="What this flag switches on.">
        </label>
        <label class="block">
          <span class="label">Plans</span>
          <select v-model="form.plans" class="input">
            <option>All</option><option>Workshop</option><option>Group</option><option>Workshop, Group</option><option>Starter</option>
          </select>
        </label>
        <label class="block">
          <span class="label">Suppliers in scope</span>
          <input v-model.number="form.suppliers" class="input" type="number" min="0">
        </label>
        <label class="block">
          <span class="label">Rollout %</span>
          <input v-model="form.rollout" class="input" type="number" min="0" max="100">
        </label>
        <label class="block">
          <span class="label">Notes</span>
          <input v-model="form.notes" class="input" type="text" placeholder="Why this exists, who asked for it.">
        </label>
      </div>
    </div>

    <div class="flex justify-end gap-2">
      <RouterLink to="/flags" class="btn btn-light">Cancel</RouterLink>
      <button class="btn btn-brand" type="button" @click="save">{{ editingId ? "Save changes" : "Create flag" }}</button>
    </div>
  </div>
</template>
