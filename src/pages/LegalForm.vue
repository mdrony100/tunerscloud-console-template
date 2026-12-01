<script setup>
import { computed, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord, saveRecord } from "../store.js";

const props = defineProps({ kind: { type: String, default: "policy" } });
const route = useRoute();
const router = useRouter();
const isRequest = computed(() => props.kind === "gdpr");
const store = computed(() => (isRequest.value ? "gdpr" : "policies"));
const editingId = route.params.id;
const existing = editingId ? findRecord(store.value, editingId) : null;

const form = reactive({
  page: existing?.page ?? "Terms of service",
  version: existing?.version ?? "v1",
  updated: existing?.updated ?? new Date().toISOString().slice(0, 10),
  status: existing?.status ?? "Draft",
  body: existing?.body ?? "",
  who: existing?.who ?? "",
  kind: existing?.kind ?? "Export",
  due: existing?.due ?? "",
});
const errors = reactive({});

function save() {
  if (isRequest.value) {
    errors.who = form.who.trim() ? "" : "Enter the requester email.";
    if (errors.who) return;
    const payload = { who: form.who.trim(), kind: form.kind, due: form.due, status: form.status };
    const id = saveRecord("gdpr", editingId, { ...payload, id: editingId || payload.who });
    router.push(`/legal/gdpr/${id}`);
    return;
  }
  errors.page = form.page.trim() ? "" : "Enter the page name.";
  if (errors.page) return;
  const payload = { page: form.page.trim(), version: form.version, updated: form.updated, status: form.status, body: form.body };
  const id = saveRecord("policies", editingId, { ...payload, id: editingId || `${payload.page}-${payload.version}` });
  router.push(`/legal/policies/${id}`);
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">{{ editingId ? "Edit" : "New" }} {{ isRequest ? "GDPR request" : "policy version" }}</h1>
        <p class="text-sm text-slate-500">{{ isRequest ? "Log an export, deletion or rectification request and track its deadline." : "Publish a new version of a legal page. Old versions stay in the list." }}</p>
      </div>
      <RouterLink to="/legal" class="btn btn-light"><Icon name="chevron" :size="15" /> Back to legal</RouterLink>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">{{ isRequest ? "Request" : "Page" }}</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
        <template v-if="!isRequest">
          <label class="block">
            <span class="label">Page</span>
            <select v-model="form.page" class="input">
              <option>Terms of service</option><option>Privacy policy</option><option>Refund policy</option>
              <option>Cookie notice</option><option>Acceptable use</option><option>Supplier agreement</option>
            </select>
            <span v-if="errors.page" class="mt-1 block text-xs text-red-600">{{ errors.page }}</span>
          </label>
          <label class="block">
            <span class="label">Version</span>
            <input v-model="form.version" class="input" type="text" placeholder="v4">
          </label>
          <label class="block">
            <span class="label">Updated</span>
            <input v-model="form.updated" class="input" type="date">
          </label>
        </template>

        <template v-else>
          <label class="block lg:col-span-2">
            <span class="label">Requested by</span>
            <input v-model="form.who" class="input" type="email" placeholder="sam@torquelab.uk">
            <span v-if="errors.who" class="mt-1 block text-xs text-red-600">{{ errors.who }}</span>
          </label>
          <label class="block">
            <span class="label">Type</span>
            <select v-model="form.kind" class="input">
              <option>Export</option><option>Delete</option><option>Rectify</option><option>Restrict</option>
            </select>
          </label>
          <label class="block">
            <span class="label">Due</span>
            <input v-model="form.due" class="input" type="date">
          </label>
        </template>

        <label class="block">
          <span class="label">Status</span>
          <select v-model="form.status" class="input">
            <option v-if="isRequest">Pending</option><option v-if="isRequest">In progress</option>
            <option v-if="isRequest">Completed</option><option v-if="isRequest">Rejected</option>
            <option v-if="!isRequest">Draft</option><option v-if="!isRequest">Published</option>
            <option v-if="!isRequest">Archived</option>
          </select>
        </label>

        <label v-if="!isRequest" class="block lg:col-span-3">
          <span class="label">Page copy</span>
          <textarea v-model="form.body" class="input" rows="7" placeholder="The text suppliers and dealers see on the portal." />
        </label>
      </div>
    </div>

    <div class="flex justify-end gap-2">
      <RouterLink to="/legal" class="btn btn-light">Cancel</RouterLink>
      <button class="btn btn-brand" type="button" @click="save">{{ editingId ? "Save changes" : "Create" }}</button>
    </div>
  </div>
</template>
