<script setup>
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { tree, remove, makeName, modelName, yearName } from "../hierarchy.js";

const route = useRoute();
const router = useRouter();
const levels = ["makes", "models", "years", "engines"];
const labels = { makes: "Make", models: "Model", years: "Year / generation", engines: "Engine" };
const initial = ["makes", "models", "years", "engines"].includes(route.query.tab) ? route.query.tab : "makes";
const active = ref(initial);
const flash = ref("");

const rows = computed(() => {
  if (active.value === "makes") return tree.makes;
  if (active.value === "models") return tree.models;
  if (active.value === "years") return tree.years;
  return tree.engines;
});

const childCount = (level, id) => {
  if (level === "makes") return tree.models.filter((m) => m.makeId === id).length;
  if (level === "models") return tree.years.filter((y) => y.modelId === id).length;
  if (level === "years") return tree.engines.filter((e) => e.yearId === id).length;
  return 0;
};

function path(row) {
  if (active.value === "makes") return "";
  if (active.value === "models") return makeName(row.makeId);
  if (active.value === "years") return `${makeName(row.makeId)} · ${modelName(row.modelId)}`;
  return `${makeName(row.makeId)} · ${modelName(row.modelId)} · ${yearName(row.yearId)}`;
}

function drop(row) {
  remove(active.value, row.id);
  flash.value = `${row.name} removed.`;
}

function edit(row) { router.push(`/vehicle-data/${active.value}/${row.id}/edit`); }
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">Makes & models</h1>
        <p class="text-sm text-slate-500">Create each level of the vehicle tree, in dependency order.</p>
      </div>
      <div class="flex gap-2">
        <RouterLink to="/vehicle-data" class="btn btn-light"><Icon name="chevron" :size="15" /> Catalogue</RouterLink>
        <RouterLink class="btn btn-brand" :to="`/vehicle-data/${active}/new`"><Icon name="plus" :size="15" /> New {{ labels[active].toLowerCase() }}</RouterLink>
      </div>
    </div>

    <div class="card">
      <div class="flex flex-wrap gap-1 border-b border-black/5 px-2 pt-2">
        <button
          v-for="level in levels"
          :key="level"
          type="button"
          class="rounded-t px-3 py-2 text-sm font-medium"
          :class="active === level ? 'border-b-2 border-[#f97316] text-[#f97316]' : 'text-slate-600 hover:text-slate-800'"
          @click="active = level"
        >
          {{ labels[level] }}s <span class="ml-1 text-xs text-slate-400">{{ tree[level].length }}</span>
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="table">
          <thead>
            <tr>
              <th>{{ labels[active] }}</th>
              <th v-if="active !== 'makes'">Path</th>
              <th v-if="active === 'engines'">Stock</th>
              <th v-if="active === 'engines'">Stage 1</th>
              <th v-if="active === 'engines'">Stage 2</th>
              <th v-if="active !== 'engines'">Children</th>
              <th>Status</th>
              <th class="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.id">
              <td class="font-medium text-slate-800">{{ row.name }}</td>
              <td v-if="active !== 'makes'" class="text-slate-500">{{ path(row) }}</td>
              <td v-if="active === 'engines'">{{ row.stockPower }} hp / {{ row.stockTorque }} Nm</td>
              <td v-if="active === 'engines'">{{ row.stage1?.power }} hp / {{ row.stage1?.torque }} Nm <span class="text-slate-500">(+{{ row.stage1?.gainPower }} / +{{ row.stage1?.gainTorque }})</span></td>
              <td v-if="active === 'engines'">{{ row.stage2?.power }} hp / {{ row.stage2?.torque }} Nm <span class="text-slate-500">(+{{ row.stage2?.gainPower }} / +{{ row.stage2?.gainTorque }})</span></td>
              <td v-if="active !== 'engines'" class="text-slate-600">{{ childCount(active, row.id) }}</td>
              <td><span class="pill" :class="row.status === 'Archived' ? 'pill-red' : 'pill-green'">{{ row.status }}</span></td>
              <td class="text-right">
                <button class="btn btn-light btn-sm" type="button" title="Edit" @click="edit(row)"><Icon name="pencil" :size="15" /></button>
                <button class="btn btn-light btn-sm ml-1" type="button" title="Delete" @click="drop(row)"><Icon name="trash" :size="15" /></button>
              </td>
            </tr>
            <tr v-if="!rows.length"><td :colspan="active === 'engines' ? 7 : 5" class="px-4 py-6 text-center text-sm text-slate-500">Nothing here yet. Use New {{ labels[active].toLowerCase() }}.</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="flash" class="rounded-lg bg-[#343a40] px-4 py-2 text-sm text-white">{{ flash }}</div>
  </div>
</template>
