<script setup>
import { computed, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import forms from "../forms.js";
import { findRecord, saveRecord } from "../store.js";

const props = defineProps({ page: { type: String, required: true }, base: { type: String, default: "" } });
const basePath = computed(() => props.base || `/${props.page}`);
const route = useRoute();
const router = useRouter();

const config = computed(() => forms[props.page]);
const editing = computed(() => Boolean(route.params.id));
const existing = computed(() => (editing.value ? findRecord(props.page, route.params.id) : null));

const form = reactive({});
for (const field of config.value.fields) {
  const value = existing.value?.[field.key];
  form[field.key] = field.type === "checkbox" ? Boolean(value) : (value ?? "");
}

const errors = ref({});

function save() {
  const next = {};
  for (const field of config.value.fields) {
    const value = form[field.key];
    if (field.required && !String(value ?? "").trim()) next[field.key] = `${field.label} is required.`;
    if (field.type === "number") next[field.key] = null;
  }
  const found = Object.fromEntries(Object.entries(next).filter(([, message]) => message));
  errors.value = found;
  if (Object.keys(found).length > 0) return;

  const payload = { ...form };
  if (payload.updated !== undefined || true) payload.updated = "just now";
  const id = saveRecord(props.page, editing.value ? route.params.id : null, payload);
  router.push({ path: basePath.value, query: { saved: id } });
}

function cancel() {
  router.push(basePath.value);
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">
          {{ editing ? `Edit ${config.title}` : `New ${config.title}` }}
        </h1>
        <p class="text-sm text-slate-500">
          {{ config.subtitle }}
        </p>
      </div>
      <button class="btn btn-light" type="button" @click="cancel">
        <Icon name="chevron" :size="15" /> Back to list
      </button>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="font-semibold">{{ config.title === "supplier" ? "Supplier details" : "Details" }}</span>
      </div>
      <div class="grid gap-4 p-4 md:grid-cols-2">
        <label
          v-for="field in config.fields"
          :key="field.key"
          class="block"
          :class="{ 'md:col-span-2': field.type === 'textarea' }"
        >
          <span class="form-label">{{ field.label }}</span>
          <textarea
            v-if="field.type === 'textarea'"
            v-model="form[field.key]"
            class="form-control"
            rows="3"
            :placeholder="field.placeholder"
          />
          <select
            v-else-if="field.type === 'select'"
            v-model="form[field.key]"
            class="form-control"
          >
            <option value="">Choose…</option>
            <option v-for="option in field.options" :key="option" :value="option">{{ option }}</option>
          </select>
          <span v-else-if="field.type === 'checkbox'" class="form-check">
            <input v-model="form[field.key]" type="checkbox" class="form-check-input">
            <span class="form-check-label">{{ field.placeholder || "Done" }}</span>
          </span>
          <input
            v-else
            v-model="form[field.key]"
            class="form-control"
            :type="field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'"
            :placeholder="field.placeholder"
          >
          <span v-if="errors[field.key]" class="form-text text-red-600">{{ errors[field.key] }}</span>
        </label>
      </div>
      <div class="flex items-center gap-2 border-t border-black/10 px-4 py-3">
        <button class="btn btn-brand" type="button" @click="save">
          <Icon name="check" :size="15" /> {{ editing ? "Save changes" : `Create ${config.title}` }}
        </button>
        <button class="btn btn-light" type="button" @click="cancel">
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>
