<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { tree, remove, makeName, modelName, yearName } from "../hierarchy.js";

defineProps({ embedded: { type: Boolean, default: false } });
const route = useRoute();
const router = useRouter();
const levels = ["makes", "models", "years", "engines"];
const labels = { makes: "Make", models: "Model", years: "Year / generation", engines: "Engine" };
const initial = levels.includes(route.query.level) ? route.query.level : "makes";
const active = ref(initial);
watch(() => route.query.level, (value) => {
  if (levels.includes(value)) active.value = value;
});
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
  if (!window.confirm(`Delete “${row.name}”?`)) return;
  remove(active.value, row.id);
  flash.value = `${row.name} removed.`;
}

function edit(row) { router.push(`/vehicle-data/${active.value}/${row.id}/edit`); }
</script>

<template>
  <div class="space-y-3">
    <div class="flex justify-end">
      <RouterLink class="btn btn-brand" :to="`/vehicle-data/${active}/new`"><Icon name="plus" :size="15" /> New {{ labels[active].toLowerCase() }}</RouterLink>
    </div>

    <div class="card">
      <div class="flex flex-wrap gap-1 border-b border-white/10 px-2 pt-2">
        <button
          v-for="level in levels"
          :key="level"
          type="button"
          class="rounded-t border-b-2 px-3 py-2 text-sm font-medium"
          :class="active === level ? 'border-white text-white' : 'border-transparent text-slate-400 hover:text-white'"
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
              <td class="font-medium text-white">{{ row.name }}</td>
              <td v-if="active !== 'makes'" class="text-slate-500">{{ path(row) }}</td>
              <td v-if="active === 'engines'">{{ row.stockPower }} hp / {{ row.stockTorque }} Nm</td>
              <td v-if="active === 'engines'">{{ row.stage1?.power }} hp / {{ row.stage1?.torque }} Nm <span class="text-slate-500">(+{{ row.stage1?.gainPower }} / +{{ row.stage1?.gainTorque }})</span></td>
              <td v-if="active === 'engines'">{{ row.stage2?.power }} hp / {{ row.stage2?.torque }} Nm <span class="text-slate-500">(+{{ row.stage2?.gainPower }} / +{{ row.stage2?.gainTorque }})</span></td>
              <td v-if="active !== 'engines'" class="text-slate-300">{{ childCount(active, row.id) }}</td>
              <td><span class="pill" :class="row.status === 'Archived' ? 'pill-red' : 'pill-green'">{{ row.status }}</span></td>
              <td class="text-right">
                <div class="flex justify-end gap-0.5">
                  <button class="icon-btn" type="button" title="Edit" aria-label="Edit" @click="edit(row)"><Icon name="pencil" :size="15" /></button>
                  <button class="icon-btn is-danger" type="button" title="Delete" aria-label="Delete" @click="drop(row)"><Icon name="trash" :size="15" /></button>
                </div>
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
