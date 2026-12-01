<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord, saveRecord, removeRecord } from "../store.js";

const props = defineProps({ kind: { type: String, default: "announcement" } });
const route = useRoute();
const router = useRouter();
const isEntry = computed(() => props.kind === "changelog");
const store = computed(() => (isEntry.value ? "changelog" : "announcements"));
const base = computed(() => (isEntry.value ? "/announcements/changelog" : "/announcements"));
const item = computed(() => findRecord(store.value, route.params.id));

function setStatus(status) {
  if (!item.value) return;
  saveRecord(store.value, item.value.id, { status });
}
function remove() {
  removeRecord(store.value, item.value.id);
  router.push("/announcements");
}
</script>

<template>
  <div v-if="!item" class="card p-6 text-sm text-slate-600">That {{ isEntry ? "entry" : "announcement" }} no longer exists.</div>
  <div v-else class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Messaging</p>
        <h1 class="text-xl font-semibold text-slate-800">{{ item.title }}</h1>
        <p class="text-sm text-slate-500">{{ item.audience }} · {{ item.channel || "Changelog" }} · {{ item.sent }}</p>
      </div>
      <div class="flex gap-2">
        <RouterLink to="/announcements" class="btn btn-light"><Icon name="chevron" :size="15" /> Back</RouterLink>
        <RouterLink class="btn btn-brand" :to="`${base}/${item.id}/edit`"><Icon name="pencil" :size="15" /> Edit</RouterLink>
      </div>
    </div>

    <div class="grid gap-3 sm:grid-cols-4">
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Status</p><p class="mt-1"><span class="pill" :class="item.status === 'Published' ? 'pill-green' : item.status === 'Scheduled' ? 'pill-amber' : 'pill-grey'">{{ item.status }}</span></p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Audience</p><p class="text-sm font-medium text-slate-800">{{ item.audience }}</p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Channel</p><p class="text-sm font-medium text-slate-800">{{ item.channel || "Changelog" }}</p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Date</p><p class="text-sm font-medium text-slate-800">{{ item.sent }}</p></div>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Preview</span><span class="pill pill-blue">{{ item.channel || "Changelog" }}</span></div>
      <div class="p-4">
        <div class="rounded-lg border border-[#fed7aa] bg-[#fff7ed] p-4">
          <p class="text-sm font-semibold text-slate-800">{{ item.title }}</p>
          <p class="mt-1 text-sm text-slate-600">{{ item.body || "No body written yet. Use Edit to add the message suppliers will read." }}</p>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Actions</span></div>
      <div class="flex flex-wrap gap-2 p-4">
        <button class="btn btn-brand" type="button" @click="setStatus('Published')">Publish now</button>
        <button class="btn btn-light" type="button" @click="setStatus('Scheduled')">Schedule</button>
        <button class="btn btn-light" type="button" @click="setStatus('Withdrawn')">Withdraw</button>
        <button class="btn btn-light text-red-600" type="button" @click="remove">Delete</button>
      </div>
    </div>
  </div>
</template>
