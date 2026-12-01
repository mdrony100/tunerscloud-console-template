<script setup>
import { computed, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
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
  power: existing?.power ?? "",
  torque: existing?.torque ?? "",
  gainPower: existing?.gainPower ?? "",
  gainTorque: existing?.gainTorque ?? "",
  status: existing?.status ?? "Licensed",
});
const errors = reactive({});

const makes = computed(() => tree.makes.map((make) => make.name));
const makeRow = computed(() => tree.makes.find((make) => make.name === form.make));
const modelRow = computed(() => (makeRow.value ? modelsOf(makeRow.value.id).find((m) => m.name === form.model) : null));
const yearRow = computed(() => (modelRow.value ? yearsOf(modelRow.value.id).find((y) => y.name === form.year) : null));
const models = computed(() => (makeRow.value ? modelsOf(makeRow.value.id).map((m) => m.name) : []));
const years = computed(() => (modelRow.value ? yearsOf(modelRow.value.id).map((y) => y.name) : []));
const engines = computed(() => (yearRow.value ? enginesOf(yearRow.value.id).map((e) => e.name) : []));

function pickEngine() {
  const row = yearRow.value ? enginesOf(yearRow.value.id).find((e) => e.name === form.engine) : null;
  if (!row) return;
  form.power = row.power;
  form.torque = row.torque;
  form.gainPower = row.gainPower;
  form.gainTorque = row.gainTorque;
}

function onMake() { form.model = ""; form.year = ""; form.engine = ""; }
function onModel() { form.year = ""; form.engine = ""; }
function onYear() { form.engine = ""; }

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
        <p class="text-sm text-slate-500">Select the vehicle, then confirm the power and torque figures.</p>
      </div>
      <RouterLink to="/vehicle-data" class="btn btn-light"><Icon name="chevron" :size="15" /> Back to catalogue</RouterLink>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Vehicle</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label class="block">
          <span class="label">01 Make</span>
          <select v-model="form.make" class="input" @change="onMake">
            <option value="">Select an option</option>
            <option v-for="make in makes" :key="make" :value="make">{{ make }}</option>
          </select>
          <span v-if="errors.make" class="mt-1 block text-xs text-red-600">{{ errors.make }}</span>
        </label>
        <label class="block">
          <span class="label">02 Model</span>
          <select v-model="form.model" class="input" :disabled="!form.make" @change="onModel">
            <option value="">Select an option</option>
            <option v-for="model in models" :key="model" :value="model">{{ model }}</option>
          </select>
          <span v-if="errors.model" class="mt-1 block text-xs text-red-600">{{ errors.model }}</span>
        </label>
        <label class="block">
          <span class="label">03 Year / generation</span>
          <select v-model="form.year" class="input" :disabled="!form.model" @change="onYear">
            <option value="">Select an option</option>
            <option v-for="year in years" :key="year" :value="year">{{ year }}</option>
          </select>
          <span v-if="errors.year" class="mt-1 block text-xs text-red-600">{{ errors.year }}</span>
        </label>
        <label class="block">
          <span class="label">04 Engine</span>
          <select v-model="form.engine" class="input" :disabled="!form.year" @change="pickEngine">
            <option value="">Select an option</option>
            <option v-for="engine in engines" :key="engine" :value="engine">{{ engine }}</option>
          </select>
          <span v-if="errors.engine" class="mt-1 block text-xs text-red-600">{{ errors.engine }}</span>
        </label>
      </div>
      <p v-if="!form.make" class="px-4 pb-4 text-sm text-slate-500">Select a make to begin.</p>
    </div>

    <div v-if="form.engine" class="card">
      <div class="card-header"><span class="font-semibold">Performance</span><span class="pill pill-blue">Stage 1</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label class="block">
          <span class="label">Power (hp)</span>
          <input v-model.number="form.power" class="input" type="number" min="0">
        </label>
        <label class="block">
          <span class="label">Torque (Nm)</span>
          <input v-model.number="form.torque" class="input" type="number" min="0">
        </label>
        <label class="block">
          <span class="label">Gain power (hp)</span>
          <input v-model.number="form.gainPower" class="input" type="number" min="0">
        </label>
        <label class="block">
          <span class="label">Gain torque (Nm)</span>
          <input v-model.number="form.gainTorque" class="input" type="number" min="0">
        </label>
      </div>
      <div class="flex flex-wrap items-center gap-3 border-t border-black/5 px-4 py-3 text-sm text-slate-600">
        <span>Tuned: <strong class="text-slate-800">{{ Number(form.power || 0) + Number(form.gainPower || 0) }} hp</strong></span>
        <span>·</span>
        <span><strong class="text-slate-800">{{ Number(form.torque || 0) + Number(form.gainTorque || 0) }} Nm</strong></span>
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
      <button class="btn btn-brand" type="button" @click="save">
        {{ editingId ? "Save changes" : "Create vehicle" }}
      </button>
    </div>
  </div>
</template>
