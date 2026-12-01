<script setup>
import { computed, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import SearchSelect from "../components/SearchSelect.vue";
import { tree, modelsOf, yearsOf, save } from "../hierarchy.js";

const props = defineProps({ level: { type: String, required: true } });
const route = useRoute();
const router = useRouter();
const editingId = route.params.id;
const existing = editingId ? tree[props.level].find((item) => item.id === editingId) : null;

const labels = { makes: "make", models: "model", years: "year / generation", engines: "engine" };

const form = reactive({
  name: existing?.name ?? "",
  makeId: existing?.makeId ?? "",
  modelId: existing?.modelId ?? "",
  yearId: existing?.yearId ?? "",
  stockPower: existing?.stockPower ?? "",
  stockTorque: existing?.stockTorque ?? "",
  stage1: { ...(existing?.stage1 ?? { power: "", torque: "", gainPower: "", gainTorque: "" }) },
  stage2: { ...(existing?.stage2 ?? { power: "", torque: "", gainPower: "", gainTorque: "" }) },
  status: existing?.status ?? (props.level === "makes" ? "Active" : "Licensed"),
  notes: existing?.notes ?? "",
});
const errors = reactive({});

const makeOptions = computed(() => tree.makes.map((make) => ({ value: make.id, label: make.name })));
const modelOptions = computed(() => (form.makeId ? modelsOf(form.makeId).map((m) => ({ value: m.id, label: m.name })) : []));
const yearOptions = computed(() => (form.modelId ? yearsOf(form.modelId).map((y) => ({ value: y.id, label: y.name })) : []));

function onMake() { form.modelId = ""; form.yearId = ""; }
function onModel() { form.yearId = ""; }

const tuned = (stage) => ({
  power: Number(stage.power || 0) + Number(stage.gainPower || 0),
  torque: Number(stage.torque || 0) + Number(stage.gainTorque || 0),
});

function submit() {
  errors.name = form.name ? "" : `Enter a ${labels[props.level]}.`;
  errors.make = props.level !== "makes" && !form.makeId ? "Choose a make." : "";
  errors.model = ["years", "engines"].includes(props.level) && !form.modelId ? "Choose a model." : "";
  errors.year = props.level === "engines" && !form.yearId ? "Choose a year or generation." : "";
  if (Object.values(errors).some(Boolean)) return;

  const payload = { ...form, name: form.name.trim() };
  if (props.level === "makes") { delete payload.makeId; delete payload.modelId; delete payload.yearId; }
  if (props.level === "models") { delete payload.modelId; delete payload.yearId; }
  if (props.level === "years") { delete payload.yearId; }
  if (props.level !== "engines") {
    delete payload.stockPower; delete payload.stockTorque; delete payload.stage1; delete payload.stage2;
  }
  if (props.level !== "makes") payload.parentId = form.makeId || form.modelId || form.yearId;

  save(props.level, { ...payload, id: editingId });
  router.push({ path: "/vehicle-data/tree", query: { tab: props.level } });
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">{{ editingId ? "Edit" : "New" }} {{ labels[level] }}</h1>
        <p class="text-sm text-slate-500">
          <template v-if="level === 'makes'">Makes have no dependency, they sit at the top of the catalogue.</template>
          <template v-else-if="level === 'models'">A model belongs to one make.</template>
          <template v-else-if="level === 'years'">A year or generation belongs to one make and model.</template>
          <template v-else>An engine belongs to one make, model and year, and carries Stage 1 and Stage 2 figures.</template>
        </p>
      </div>
      <RouterLink :to="{ path: '/vehicle-data/tree', query: { tab: level } }" class="btn btn-light"><Icon name="chevron" :size="15" /> Back</RouterLink>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Details</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
        <div v-if="level !== 'makes'">
          <span class="label">Make</span>
          <SearchSelect v-model="form.makeId" :options="makeOptions" placeholder="Select a make" @update:model-value="onMake" />
          <span v-if="errors.make" class="mt-1 block text-xs text-red-600">{{ errors.make }}</span>
        </div>
        <div v-if="['years', 'engines'].includes(level)">
          <span class="label">Model</span>
          <SearchSelect v-model="form.modelId" :options="modelOptions" :disabled="!form.makeId" placeholder="Select a model" @update:model-value="onModel" />
          <span v-if="errors.model" class="mt-1 block text-xs text-red-600">{{ errors.model }}</span>
        </div>
        <div v-if="level === 'engines'">
          <span class="label">Year / generation</span>
          <SearchSelect v-model="form.yearId" :options="yearOptions" :disabled="!form.modelId" placeholder="Select a year" />
          <span v-if="errors.year" class="mt-1 block text-xs text-red-600">{{ errors.year }}</span>
        </div>
        <label class="block">
          <span class="label">{{ level === 'makes' ? 'Make' : level === 'models' ? 'Model' : level === 'years' ? 'Year / generation' : 'Engine' }}</span>
          <input v-model="form.name" class="input" type="text" :placeholder="level === 'makes' ? 'BMW' : level === 'models' ? '3 Series (F30)' : level === 'years' ? '2012-2019' : '320d (N47 2.0d)'">
          <span v-if="errors.name" class="mt-1 block text-xs text-red-600">{{ errors.name }}</span>
        </label>
        <label class="block">
          <span class="label">Status</span>
          <select v-model="form.status" class="input">
            <option>Active</option><option>Licensed</option><option>Example</option><option>Draft</option><option>Archived</option>
          </select>
        </label>
        <label class="block">
          <span class="label">Notes</span>
          <textarea v-model="form.notes" class="input" rows="1" placeholder="Optional note." />
        </label>
      </div>
    </div>

    <template v-if="level === 'engines'">
      <div class="card">
        <div class="card-header"><span class="font-semibold">Stock</span><span class="pill pill-grey">Factory</span></div>
        <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label class="block"><span class="label">Power (hp)</span><input v-model.number="form.stockPower" class="input" type="number" min="0"></label>
          <label class="block"><span class="label">Torque (Nm)</span><input v-model.number="form.stockTorque" class="input" type="number" min="0"></label>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><span class="font-semibold">Stage 1</span><span class="pill pill-blue">Stage 1</span></div>
        <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label class="block"><span class="label">Power (hp)</span><input v-model.number="form.stage1.power" class="input" type="number" min="0"></label>
          <label class="block"><span class="label">Torque (Nm)</span><input v-model.number="form.stage1.torque" class="input" type="number" min="0"></label>
          <label class="block"><span class="label">Gain power (hp)</span><input v-model.number="form.stage1.gainPower" class="input" type="number" min="0"></label>
          <label class="block"><span class="label">Gain torque (Nm)</span><input v-model.number="form.stage1.gainTorque" class="input" type="number" min="0"></label>
        </div>
        <div class="border-t border-black/5 px-4 py-3 text-sm text-slate-600">Tuned: <strong class="text-slate-800">{{ tuned(form.stage1).power }} hp</strong> · <strong class="text-slate-800">{{ tuned(form.stage1).torque }} Nm</strong></div>
      </div>

      <div class="card">
        <div class="card-header"><span class="font-semibold">Stage 2</span><span class="pill pill-amber">Stage 2</span></div>
        <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label class="block"><span class="label">Power (hp)</span><input v-model.number="form.stage2.power" class="input" type="number" min="0"></label>
          <label class="block"><span class="label">Torque (Nm)</span><input v-model.number="form.stage2.torque" class="input" type="number" min="0"></label>
          <label class="block"><span class="label">Gain power (hp)</span><input v-model.number="form.stage2.gainPower" class="input" type="number" min="0"></label>
          <label class="block"><span class="label">Gain torque (Nm)</span><input v-model.number="form.stage2.gainTorque" class="input" type="number" min="0"></label>
        </div>
        <div class="border-t border-black/5 px-4 py-3 text-sm text-slate-600">Tuned: <strong class="text-slate-800">{{ tuned(form.stage2).power }} hp</strong> · <strong class="text-slate-800">{{ tuned(form.stage2).torque }} Nm</strong></div>
      </div>
    </template>

    <div class="flex justify-end gap-2">
      <RouterLink :to="{ path: '/vehicle-data/tree', query: { tab: level } }" class="btn btn-light">Cancel</RouterLink>
      <button class="btn btn-brand" type="button" @click="submit">{{ editingId ? "Save changes" : `Create ${labels[level]}` }}</button>
    </div>
  </div>
</template>
