<script setup>
import { reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord, saveRecord } from "../store.js";

const props = defineProps({ kind: { type: String, default: "announcement" } });
const route = useRoute();
const router = useRouter();
const isEntry = props.kind === "changelog";
const store = isEntry ? "changelog" : "announcements";
const base = isEntry ? "/announcements/changelog" : "/announcements";
const editingId = route.params.id;
const existing = editingId ? findRecord(store, editingId) : null;

const form = reactive({
  title: existing?.title ?? "",
  audience: existing?.audience ?? (isEntry ? "Everyone" : "All suppliers"),
  channel: existing?.channel ?? "Banner + email",
  sent: existing?.sent ?? new Date().toISOString().slice(0, 10),
  status: existing?.status ?? (isEntry ? "Published" : "Draft"),
  body: existing?.body ?? "",
});
const errors = reactive({});

function save() {
  errors.title = form.title.trim() ? "" : "Enter a title.";
  if (errors.title) return;
  const payload = { ...form, title: form.title.trim() };
  if (isEntry) delete payload.channel;
  const id = saveRecord(store, editingId, { ...payload, id: editingId || payload.title });
  router.push(`${base}/${id}`);
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">{{ editingId ? "Edit" : "New" }} {{ isEntry ? "changelog entry" : "announcement" }}</h1>
        <p class="text-sm text-slate-500">{{ isEntry ? "Short release notes shown in the supplier changelog." : "Broadcast a banner, in-app message or email to suppliers and dealers." }}</p>
      </div>
      <RouterLink to="/announcements" class="btn btn-light"><Icon name="chevron" :size="15" /> Back to announcements</RouterLink>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">{{ isEntry ? "Entry" : "Message" }}</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
        <label class="block lg:col-span-2">
          <span class="label">Title</span>
          <input v-model="form.title" class="input" type="text" :placeholder="isEntry ? 'Bosch search added to the supplier panel' : 'Scheduled maintenance'">
          <span v-if="errors.title" class="mt-1 block text-xs text-red-600">{{ errors.title }}</span>
        </label>
        <label class="block">
          <span class="label">Status</span>
          <select v-model="form.status" class="input">
            <option>Draft</option><option>Scheduled</option><option>Published</option><option>Withdrawn</option>
          </select>
        </label>
        <label class="block">
          <span class="label">{{ isEntry ? "Visible to" : "Audience" }}</span>
          <select v-model="form.audience" class="input">
            <option>All suppliers</option><option>Suppliers with widgets</option><option>Dealers</option><option>Everyone</option>
          </select>
        </label>
        <label v-if="!isEntry" class="block">
          <span class="label">Channel</span>
          <select v-model="form.channel" class="input">
            <option>Banner + email</option><option>In-app</option><option>Email</option><option>Banner</option>
          </select>
        </label>
        <label class="block">
          <span class="label">{{ isEntry ? "Date" : "Send date" }}</span>
          <input v-model="form.sent" class="input" type="date">
        </label>
        <label class="block lg:col-span-3">
          <span class="label">Body</span>
          <textarea v-model="form.body" class="input" rows="4" placeholder="What suppliers will read." />
        </label>
      </div>
    </div>

    <div class="flex justify-end gap-2">
      <RouterLink to="/announcements" class="btn btn-light">Cancel</RouterLink>
      <button class="btn btn-brand" type="button" @click="save">{{ editingId ? "Save changes" : "Create" }}</button>
    </div>
  </div>
</template>
