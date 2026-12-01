<script setup>
import { computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord, saveRecord, removeRecord } from "../store.js";

const props = defineProps({ kind: { type: String, default: "policy" } });
const route = useRoute();
const router = useRouter();
const isRequest = computed(() => props.kind === "gdpr");
const store = computed(() => (isRequest.value ? "gdpr" : "policies"));
const base = computed(() => (isRequest.value ? "/legal/gdpr" : "/legal/policies"));
const item = computed(() => findRecord(store.value, route.params.id));

function setStatus(status) {
  if (item.value) saveRecord(store.value, item.value.id, { status });
}
function download() {
  if (!item.value) return;
  const name = isRequest.value ? `gdpr-${item.value.who}` : `${item.value.page}-${item.value.version}`;
  const text = isRequest.value
    ? [`Request from: ${item.value.who}`, `Type: ${item.value.kind}`, `Due: ${item.value.due}`, `Status: ${item.value.status}`].join("\n")
    : [`${item.value.page} ${item.value.version}`, `Updated: ${item.value.updated}`, `Status: ${item.value.status}`, "", item.value.body || "No copy yet."].join("\n");
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${name.replace(/[^a-z0-9.-]+/gi, "-").toLowerCase()}.txt`;
  link.click();
  URL.revokeObjectURL(link.href);
}
onMounted(() => {
  if (route.query.download === "1") setTimeout(download, 250);
});

function remove() {
  removeRecord(store.value, item.value.id);
  router.push("/legal");
}
</script>

<template>
  <div v-if="!item" class="card p-6 text-sm text-slate-600">That record no longer exists.</div>
  <div v-else class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">System</p>
        <h1 class="text-xl font-semibold text-slate-800">{{ isRequest ? item.who : item.page }}</h1>
        <p class="text-sm text-slate-500">{{ isRequest ? `${item.kind} request · due ${item.due}` : `${item.version} · updated ${item.updated}` }}</p>
      </div>
      <div class="flex gap-2">
        <RouterLink to="/legal" class="btn btn-light"><Icon name="chevron" :size="15" /> Back</RouterLink>
        <button class="btn btn-light" type="button" @click="download"><Icon name="download" :size="15" /> Export</button>
        <RouterLink class="btn btn-brand" :to="`${base}/${item.id}/edit`"><Icon name="pencil" :size="15" /> Edit</RouterLink>
      </div>
    </div>

    <div class="grid gap-3 sm:grid-cols-3">
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Status</p><p class="mt-1"><span class="pill" :class="item.status === 'Published' || item.status === 'Completed' ? 'pill-green' : item.status === 'Draft' || item.status === 'Pending' ? 'pill-amber' : 'pill-grey'">{{ item.status }}</span></p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">{{ isRequest ? "Type" : "Version" }}</p><p class="text-sm font-medium text-slate-800">{{ isRequest ? item.kind : item.version }}</p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">{{ isRequest ? "Due" : "Updated" }}</p><p class="text-sm font-medium text-slate-800">{{ isRequest ? item.due : item.updated }}</p></div>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">{{ isRequest ? "Request details" : "Preview" }}</span></div>
      <div class="p-4">
        <div v-if="isRequest" class="space-y-2 text-sm text-slate-700">
          <p><span class="text-slate-500">Requester:</span> {{ item.who }}</p>
          <p><span class="text-slate-500">Right exercised:</span> {{ item.kind }}</p>
          <p><span class="text-slate-500">Deadline:</span> {{ item.due }} (30 days from receipt)</p>
          <p><span class="text-slate-500">What we hold:</span> account, invoices, job history and support threads for this supplier or dealer.</p>
        </div>
        <div v-else class="max-h-96 overflow-auto rounded-lg border border-black/5 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
          <p v-if="!item.body" class="text-slate-500">No copy written yet. Use Edit to paste the page text.</p>
          <p v-else class="whitespace-pre-line">{{ item.body }}</p>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Actions</span></div>
      <div class="flex flex-wrap gap-2 p-4">
        <template v-if="isRequest">
          <button class="btn btn-brand" type="button" @click="setStatus('In progress')">Start processing</button>
          <button class="btn btn-light" type="button" @click="setStatus('Completed')">Mark completed</button>
          <button class="btn btn-light" type="button" @click="setStatus('Rejected')">Reject</button>
        </template>
        <template v-else>
          <button class="btn btn-brand" type="button" @click="setStatus('Published')">Publish version</button>
          <button class="btn btn-light" type="button" @click="setStatus('Draft')">Move to draft</button>
          <button class="btn btn-light" type="button" @click="setStatus('Archived')">Archive</button>
        </template>
        <button class="btn btn-light text-red-600" type="button" @click="remove">Delete</button>
      </div>
    </div>
  </div>
</template>
