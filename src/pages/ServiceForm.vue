<script setup>
import { reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord, saveRecord } from "../store.js";

const props = defineProps({ kind: { type: String, required: true } });
const route = useRoute();
const router = useRouter();
const store = props.kind === "package" ? "packages" : "services";
const editingId = route.params.id;
const existing = editingId ? findRecord(store, editingId) : null;
const isPackage = props.kind === "package";

const form = reactive({
  name: (isPackage ? existing?.pack : existing?.service) ?? "",
  group: existing?.group ?? "Performance",
  suggested: existing?.suggested ?? "",
  price: existing?.price ?? "",
  credits: existing?.credits ?? 10,
  suppliers: existing?.suppliers ?? 0,
  status: existing?.status ?? "Active",
  description: existing?.description ?? "",
});
const errors = reactive({});

function save() {
  errors.name = form.name.trim() ? "" : isPackage ? "Enter the package name." : "Enter the service name.";
  if (errors.name) return;
  const payload = isPackage
    ? { pack: form.name.trim(), credits: Number(form.credits || 0), price: form.price, status: form.status, description: form.description }
    : { service: form.name.trim(), group: form.group, suggested: form.suggested, suppliers: Number(form.suppliers || 0), status: form.status, description: form.description };
  const id = saveRecord(store, editingId, { ...payload, id: editingId || payload[isPackage ? "pack" : "service"] });
  router.push("/catalogue");
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">{{ editingId ? "Edit" : "New" }} {{ isPackage ? "credit package" : "service" }}</h1>
        <p class="text-sm text-slate-500">
          {{ isPackage ? "Suppliers buy credits in these bundles." : "Suppliers copy this into their own price list." }}
        </p>
      </div>
      <RouterLink to="/catalogue" class="btn btn-light"><Icon name="chevron" :size="15" /> Back to catalogue</RouterLink>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">{{ isPackage ? "Package" : "Service" }}</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
        <label class="block">
          <span class="label">{{ isPackage ? "Package name" : "Service name" }}</span>
          <input v-model="form.name" class="input" type="text" :placeholder="isPackage ? 'Workshop 50' : 'Stage 1 remap'">
          <span v-if="errors.name" class="mt-1 block text-xs text-red-600">{{ errors.name }}</span>
        </label>

        <template v-if="!isPackage">
          <label class="block">
            <span class="label">Group</span>
            <select v-model="form.group" class="input">
              <option>Performance</option><option>Diagnostics</option><option>Emissions</option><option>Gearbox</option><option>Other</option>
            </select>
          </label>
          <label class="block">
            <span class="label">Suggested price</span>
            <input v-model="form.suggested" class="input" type="text" placeholder="A$180.00">
          </label>
          <label class="block">
            <span class="label">Suppliers using</span>
            <input v-model.number="form.suppliers" class="input" type="number" min="0">
          </label>
        </template>

        <template v-else>
          <label class="block">
            <span class="label">Credits</span>
            <input v-model.number="form.credits" class="input" type="number" min="1">
          </label>
          <label class="block">
            <span class="label">Price</span>
            <input v-model="form.price" class="input" type="text" placeholder="A$1,100.00">
          </label>
        </template>

        <label class="block">
          <span class="label">Status</span>
          <select v-model="form.status" class="input">
            <option>Active</option><option>Review</option><option>Archived</option>
          </select>
        </label>
        <label class="block lg:col-span-3">
          <span class="label">Description</span>
          <input v-model="form.description" class="input" type="text" :placeholder="isPackage ? 'What the bundle covers.' : 'What the supplier delivers for this price.'">
        </label>
      </div>
    </div>

    <div class="flex justify-end gap-2">
      <RouterLink to="/catalogue" class="btn btn-light">Cancel</RouterLink>
      <button class="btn btn-brand" type="button" @click="save">{{ editingId ? "Save changes" : "Create" }}</button>
    </div>
  </div>
</template>
