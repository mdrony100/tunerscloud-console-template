<script setup>
import { computed, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { tree, modelsOf, yearsOf, enginesOf, save } from "../hierarchy.js";

const props = defineProps({ level: { type: String, required: true } });
const route = useRoute();
const router = useRouter();
const editingId = route.params.id;
const existing = editingId ? tree[props.level].find((item) => item.id === editingId) : null;

const labels = { makes: "make", models: "model", years: "year / generation", engines: "engine" };
const titles = { makes: "make", models: "model", years: "year / generation", engines: "engine" };

const form = reactive({
  name: existing?.name ?? "",
  makeId: existing?.makeId ?? "",
  modelId: existing?.modelId ?? "",
  yearId: existing?.yearId ?? "",
  power: existing?.power ?? "",
  torque: existing?.torque ?? "",
  gainPower: existing?.gainPower ?? "",
  gainTorque: existing?.gainTorque ?? "",
  status: existing?.status ?? (props.level === "makes" ? "Active" : "Licensed"),
  notes: existing?.notes ?? "",
});
const errors = reactive({});

const models = computed(() => (form.makeId ? modelsOf(form.makeId) : []));
const years = computed(() => (form.modelId ? yearsOf(form.modelId) : []));

function onMake() { form.modelId = ""; form.yearId = ""; }
function onModel() { form.yearId = ""; }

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
  if (props.level !== "engines") { delete payload.power; delete payload.torque; delete payload.gainPower; delete payload.gainTorque; }
  if (props.level !== "makes") payload.parentId = form.makeId || form.modelId || form.yearId;

  save(props.level, { ...payload, id: editingId });
  router.push({ path: "/vehicle-data/tree", query: { tab: props.level } });
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">
          {{ editingId ? "Edit" : "New" }} {{ titles[level] }}
        </h1>
        <p class="text-sm text-slate-500">
          <template v-if="level === 'makes'">Makes have no dependency, they sit at the top of the catalogue.</template>
          <template v-else-if="level === 'models'">A model belongs to one make.</template>
          <template v-else-if="level === 'years'">A year or generation belongs to one make and model.</template>
          <template v-else>An engine belongs to one make, model and year.</template>
        </p>
      </div>
      <RouterLink to="/vehicle-data/tree" class="btn btn-light"><Icon name="chevron" :size="15" /> Back to makes and models</RouterLink>
    </div>

    <div class="card">
      <div class="card-header"><span class="font-semibold">Details</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
        <label v-if="level !== 'makes'" class="block">
          <span class="label">Make</span>
          <select v-model="form.makeId" class="input" @change="onMake">
            <option value="">Select a make</option>
            <option v-for="make in tree.makes" :key="make.id" :value="make.id">{{ make.name }}</option>
          </select>
          <span v-if="errors.make" class="mt-1 block text-xs text-red-600">{{ errors.make }}</span>
        </label>

        <label v-if="['years', 'engines'].includes(level)" class="block">
          <span class="label">Model</span>
          <select v-model="form.modelId" class="input" :disabled="!form.makeId" @change="onModel">
            <option value="">Select a model</option>
            <option v-for="model in models" :key="model.id" :value="model.id">{{ model.name }}</option>
          </select>
          <span v-if="errors.model" class="mt-1 block text-xs text-red-600">{{ errors.model }}</span>
        </label>

        <label v-if="level === 'engines'" class="block">
          <span class="label">Year / generation</span>
          <select v-model="form.yearId" class="input" :disabled="!form.modelId">
            <option value="">Select a year</option>
            <option v-for="year in years" :key="year.id" :value="year.id">{{ year.name }}</option>
          </select>
          <span v-if="errors.year" class="mt-1 block text-xs text-red-600">{{ errors.year }}</span>
        </label>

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

        <label v-if="level === 'makes'" class="block sm:col-span-2 lg:col-span-3">
          <span class="label">Notes</span>
          <textarea v-model="form.notes" class="input" rows="2" placeholder="Licence details or coverage notes." />
        </label>
      </div>
    </div>

    <div v-if="level === 'engines'" class="card">
      <div class="card-header"><span class="font-semibold">Power and torque</span><span class="pill pill-blue">Stage 1</span></div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label class="block"><span class="label">Power (hp)</span><input v-model.number="form.power" class="input" type="number" min="0"></label>
        <label class="block"><span class="label">Torque (Nm)</span><input v-model.number="form.torque" class="input" type="number" min="0"></label>
        <label class="block"><span class="label">Gain power (hp)</span><input v-model.number="form.gainPower" class="input" type="number" min="0"></label>
        <label class="block"><span class="label">Gain torque (Nm)</span><input v-model.number="form.gainTorque" class="input" type="number" min="0"></label>
      </div>
      <div class="border-t border-black/5 px-4 py-3 text-sm text-slate-600">
        Tuned: <strong class="text-slate-800">{{ Number(form.power || 0) + Number(form.gainPower || 0) }} hp</strong>
        · <strong class="text-slate-800">{{ Number(form.torque || 0) + Number(form.gainTorque || 0) }} Nm</strong>
      </div>
    </div>

    <div class="flex justify-end gap-2">
      <RouterLink to="/vehicle-data/tree" class="btn btn-light">Cancel</RouterLink>
      <button class="btn btn-brand" type="button" @click="submit">{{ editingId ? "Save changes" : `Create ${labels[level]}` }}</button>
    </div>
  </div>
</template>
