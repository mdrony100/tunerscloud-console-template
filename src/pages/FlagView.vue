<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { all as pages } from "../registry.js";
import { findRecord, saveRecord, removeRecord } from "../store.js";

const route = useRoute();
const router = useRouter();
const flag = computed(() => findRecord("flags", route.params.id));
const overrides = computed(() => {
  const rows = pages.flags?.tabs?.[1]?.rows ?? [];
  return flag.value ? rows.filter((row) => row.flag === flag.value.flag) : [];
});

function setStatus(status) {
  if (!flag.value) return;
  saveRecord("flags", flag.value.id, { status, rollout: status === "On" ? "100%" : flag.value.rollout });
}
function remove() {
  removeRecord("flags", flag.value.id);
  router.push("/flags");
}
</script>

<template>
  <div v-if="!flag" class="card p-6 text-sm text-slate-600">That flag no longer exists.</div>
  <div v-else class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Platform</p>
        <h1 class="font-mono text-xl font-semibold text-slate-800">{{ flag.flag }}</h1>
        <p class="text-sm text-slate-500">{{ flag.description || 'No description yet.' }}</p>
      </div>
      <div class="flex gap-2">
        <RouterLink to="/flags" class="btn btn-light"><Icon name="chevron" :size="15" /> Back</RouterLink>
        <RouterLink class="btn btn-brand" :to="`/flags/${flag.id}/edit`"><Icon name="pencil" :size="15" /> Edit rollout</RouterLink>
      </div>
    </div>

    <div class="grid gap-3 sm:grid-cols-4">
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Status</p><p class="mt-1"><span class="pill" :class="flag.status === 'On' ? 'pill-green' : flag.status === 'Beta' ? 'pill-amber' : 'pill-grey'">{{ flag.status }}</span></p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Rollout</p><p class="text-2xl font-semibold">{{ flag.rollout }}</p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Plans</p><p class="text-sm font-medium text-slate-800">{{ flag.plans }}</p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Suppliers in scope</p><p class="text-2xl font-semibold">{{ flag.suppliers }}</p></div>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Rollout controls</span></div>
      <div class="flex flex-wrap gap-2 p-4">
        <button class="btn btn-brand" type="button" @click="setStatus('On')">Turn on for everyone</button>
        <button class="btn btn-light" type="button" @click="setStatus('Beta')">Keep as beta</button>
        <button class="btn btn-light" type="button" @click="setStatus('Off')">Switch off</button>
        <button class="btn btn-light text-red-600" type="button" @click="remove">Delete flag</button>
      </div>
      <p v-if="flag.notes" class="border-t border-black/5 px-4 py-3 text-sm text-slate-600">{{ flag.notes }}</p>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Supplier overrides</span><span class="pill pill-grey">{{ overrides.length }}</span></div>
      <table class="table">
        <thead><tr><th>Supplier</th><th>Value</th><th>Set by</th></tr></thead>
        <tbody>
          <tr v-for="row in overrides" :key="row.supplier">
            <td class="font-medium">{{ row.supplier }}</td>
            <td><span class="pill" :class="row.value === 'On' ? 'pill-green' : 'pill-grey'">{{ row.value }}</span></td>
            <td class="text-slate-500">{{ row.by }}</td>
          </tr>
          <tr v-if="!overrides.length"><td colspan="3" class="px-4 py-4 text-sm text-slate-500">No overrides, the rollout applies to everyone in scope.</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
