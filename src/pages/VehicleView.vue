<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { findRecord } from "../store.js";

const route = useRoute();
const router = useRouter();
const make = computed(() => findRecord("vehicles", route.params.id));

const sample = computed(() => {
  const row = make.value;
  if (!row) return [];
  const models = ["320i", "330i", "M340i", "X3 30d", "X5 40i"].slice(0, Math.min(5, Math.max(1, Math.round(row.models / 30))));
  return models.map((model, index) => ({
    model,
    generation: ["G20", "G20", "G20", "G01", "G05"][index] ?? "G20",
    engines: 4 + index,
    stages: 12 + index * 3,
    updated: "2026-11-2" + (index + 1),
  }));
});
</script>

<template>
  <div v-if="!make" class="card p-6 text-sm text-slate-600">That make is no longer in the catalogue.</div>
  <div v-else class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Platform</p>
        <h1 class="text-xl font-semibold text-slate-800">{{ make.make }}</h1>
        <p class="text-sm text-slate-500">{{ make.models }} models · {{ make.engines }} engines · {{ make.stages }} stages</p>
      </div>
      <div class="flex gap-2">
        <RouterLink class="btn btn-light" to="/vehicle-data"><Icon name="chevron" :size="15" /> Back</RouterLink>
        <RouterLink class="btn btn-brand" :to="`/vehicle-data/${make.id}/edit`"><Icon name="pencil" :size="15" /> Edit make</RouterLink>
      </div>
    </div>

    <div class="grid gap-3 sm:grid-cols-4">
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Models</p><p class="text-2xl font-semibold">{{ make.models }}</p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Engines</p><p class="text-2xl font-semibold">{{ make.engines }}</p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Stages</p><p class="text-2xl font-semibold">{{ make.stages }}</p></div>
      <div class="card p-4"><p class="text-xs uppercase text-slate-500">Source</p><p class="mt-1"><span class="pill pill-green">{{ make.status }}</span></p></div>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Models and stages</span></div>
      <div class="overflow-x-auto">
        <table class="table">
          <thead><tr><th>Model</th><th>Generation</th><th>Engines</th><th>Stages</th><th>Updated</th></tr></thead>
          <tbody>
            <tr v-for="row in sample" :key="row.model">
              <td class="font-medium">{{ row.model }}</td>
              <td><code class="rounded bg-slate-100 px-1.5 py-0.5 text-xs">{{ row.generation }}</code></td>
              <td>{{ row.engines }}</td>
              <td>{{ row.stages }}</td>
              <td class="text-slate-500">{{ row.updated }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
