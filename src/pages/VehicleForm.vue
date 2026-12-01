<script setup>
import { computed, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import SearchSelect from "../components/SearchSelect.vue";
import { tree, modelsOf, yearsOf, enginesOf } from "../hierarchy.js";
import { findRecord, saveRecord } from "../store.js";

const props = defineProps({ page: { type: String, required: true } });
const route = useRoute();
const router = useRouter();
const editingId = route.params.id;
const existing = editingId ? findRecord("vehicles", editingId) : null;

const form = reactive({
  make: existing?.make ?? "",
  model: existing?.model ?? "",
  year: existing?.year ?? "",
  engine: existing?.engine ?? "",
  stage1: { ...(existing?.stage1 ?? { power: "", torque: "", gainPower: "", gainTorque: "" }) },
  stage2: { ...(existing?.stage2 ?? { power: "", torque: "", gainPower: "", gainTorque: "" }) },
  status: existing?.status ?? "Licensed",
});
const errors = reactive({});

const makeRow = computed(() => tree.makes.find((make) => make.name === form.make));
const modelRow = computed(() => (makeRow.value ? modelsOf(makeRow.value.id).find((m) => m.name === form.model) : null));
const yearRow = computed(() => (modelRow.value ? yearsOf(modelRow.value.id).find((y) => y.name === form.year) : null));

const makeOptions = computed(() => tree.makes.map((make) => ({ value: make.name, label: make.name })));
const modelOptions = computed(() => (makeRow.value ? modelsOf(makeRow.value.id).map((m) => ({ value: m.name, label: m.name })) : []));
const yearOptions = computed(() => (modelRow.value ? yearsOf(modelRow.value.id).map((y) => ({ value: y.name, label: y.name })) : []));
const engineOptions = computed(() => (yearRow.value ? enginesOf(yearRow.value.id).map((e) => ({ value: e.name, label: e.name })) : []));

function onMake() { form.model = ""; form.year = ""; form.engine = ""; }
function onModel() { form.year = ""; form.engine = ""; }
function onYear() { form.engine = ""; }

function pickEngine() {
  const row = yearRow.value ? enginesOf(yearRow.value.id).find((e) => e.name === form.engine) : null;
  if (!row) return;
  form.stage1 = { ...row.stage1 };
  form.stage2 = { ...row.stage2 };
}

const tuned = (stage) => ({
  power: Number(stage.power || 0) + Number(stage.gainPower || 0),
  torque: Number(stage.torque || 0) + Number(stage.gainTorque || 0),
});

function save() {
  errors.make = form.make ? "" : "Choose a make.";
  errors.model = form.model ? "" : "Choose a model.";
  errors.year = form.year ? "" : "Choose a year or generation.";
  errors.engine = form.engine ? "" : "Choose an engine.";
  if (Object.values(errors).some(Boolean)) return;
  const slug = `${form.make}-${form.model}-${form.year}-${form.engine}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const id = saveRecord("vehicles", editingId, { ...form, id: editingId || slug });
  router.push({ path: "/vehicle-data", query: { saved: id } });
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">{{ editingId ? "Edit vehicle" : "New vehicle" }}</h1>
        <p class="text-sm text-slate-500">Pick the vehicle, then confirm Stage 1 and Stage 2 power and torque.</p>
      </div>
      <RouterLink to="/vehicle-data" class="btn btn-light"><Icon name="chevron" :size="15" /> Back to catalogue</RouterLink>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Vehicle</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span class="label">01 Make</span>
          <SearchSelect v-model="form.make" :options="makeOptions" placeholder="Select a make" @update:model-value="onMake" />
          <span v-if="errors.make" class="mt-1 block text-xs text-red-600">{{ errors.make }}</span>
        </div>
        <div>
          <span class="label">02 Model</span>
          <SearchSelect v-model="form.model" :options="modelOptions" :disabled="!form.make" placeholder="Select a model" @update:model-value="onModel" />
          <span v-if="errors.model" class="mt-1 block text-xs text-red-600">{{ errors.model }}</span>
        </div>
        <div>
          <span class="label">03 Year / generation</span>
          <SearchSelect v-model="form.year" :options="yearOptions" :disabled="!form.model" placeholder="Select a year" @update:model-value="onYear" />
          <span v-if="errors.year" class="mt-1 block text-xs text-red-600">{{ errors.year }}</span>
        </div>
        <div>
          <span class="label">04 Engine</span>
          <SearchSelect v-model="form.engine" :options="engineOptions" :disabled="!form.year" placeholder="Select an engine" @update:model-value="pickEngine" />
          <span v-if="errors.engine" class="mt-1 block text-xs text-red-600">{{ errors.engine }}</span>
        </div>
      </div>
      <p v-if="!form.make" class="px-4 pb-4 text-sm text-slate-500">Select a make to begin.</p>
    </div>

    <div v-if="form.engine" class="card">
      <div class="card-header"><span class="font-semibold">Performance</span><span class="pill pill-blue">Stage 1</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label class="block"><span class="label">Power (hp)</span><input v-model.number="form.stage1.power" class="input" type="number" min="0"></label>
        <label class="block"><span class="label">Torque (Nm)</span><input v-model.number="form.stage1.torque" class="input" type="number" min="0"></label>
        <label class="block"><span class="label">Gain power (hp)</span><input v-model.number="form.stage1.gainPower" class="input" type="number" min="0"></label>
        <label class="block"><span class="label">Gain torque (Nm)</span><input v-model.number="form.stage1.gainTorque" class="input" type="number" min="0"></label>
      </div>
      <div class="border-t border-black/5 px-4 py-3 text-sm text-slate-600">
        Tuned: <strong class="text-slate-800">{{ tuned(form.stage1).power }} hp</strong> · <strong class="text-slate-800">{{ tuned(form.stage1).torque }} Nm</strong>
      </div>
    </div>

    <div v-if="form.engine" class="card">
      <div class="card-header"><span class="font-semibold">Performance</span><span class="pill pill-amber">Stage 2</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label class="block"><span class="label">Power (hp)</span><input v-model.number="form.stage2.power" class="input" type="number" min="0"></label>
        <label class="block"><span class="label">Torque (Nm)</span><input v-model.number="form.stage2.torque" class="input" type="number" min="0"></label>
        <label class="block"><span class="label">Gain power (hp)</span><input v-model.number="form.stage2.gainPower" class="input" type="number" min="0"></label>
        <label class="block"><span class="label">Gain torque (Nm)</span><input v-model.number="form.stage2.gainTorque" class="input" type="number" min="0"></label>
      </div>
      <div class="flex flex-wrap items-center gap-3 border-t border-black/5 px-4 py-3 text-sm text-slate-600">
        <span>Tuned: <strong class="text-slate-800">{{ tuned(form.stage2).power }} hp</strong> · <strong class="text-slate-800">{{ tuned(form.stage2).torque }} Nm</strong></span>
        <span>·</span>
        <label class="flex items-center gap-2">
          <span class="label mb-0">Source</span>
          <select v-model="form.status" class="input w-auto">
            <option>Licensed</option><option>Example</option><option>Draft</option><option>Archived</option>
          </select>
        </label>
      </div>
    </div>

    <div class="flex justify-end gap-2">
      <RouterLink to="/vehicle-data" class="btn btn-light">Cancel</RouterLink>
      <button class="btn btn-brand" type="button" @click="save">{{ editingId ? "Save changes" : "Create vehicle" }}</button>
    </div>
  </div>
</template>
