<script setup>
import { computed, onBeforeUnmount, ref, watch } from "vue";

const props = defineProps({
  modelValue: { type: [String, Number], default: "" },
  options: { type: Array, default: () => [] },
  placeholder: { type: String, default: "Select an option" },
  disabled: { type: Boolean, default: false },
});
const emit = defineEmits(["update:modelValue"]);

const open = ref(false);
const query = ref("");
const root = ref(null);

const label = computed(() => {
  const hit = props.options.find((option) => option.value === props.modelValue);
  return hit ? hit.label : "";
});
const filtered = computed(() => {
  const term = query.value.trim().toLowerCase();
  const list = term ? props.options.filter((option) => option.label.toLowerCase().includes(term)) : props.options;
  return list.slice(0, 60);
});

function show() {
  if (props.disabled) return;
  open.value = true;
  query.value = "";
}
function choose(option) {
  emit("update:modelValue", option.value);
  open.value = false;
  query.value = "";
}
function onBlur(event) {
  if (!root.value?.contains(event.relatedTarget)) open.value = false;
}
function onDocClick(event) {
  if (root.value && !root.value.contains(event.target)) open.value = false;
}
watch(open, (value) => {
  if (value) document.addEventListener("mousedown", onDocClick);
  else document.removeEventListener("mousedown", onDocClick);
});
onBeforeUnmount(() => document.removeEventListener("mousedown", onDocClick));
</script>

<template>
  <div ref="root" class="relative" @blur="onBlur">
    <div
      class="input flex cursor-pointer items-center justify-between gap-2"
      :class="{ 'opacity-60': disabled }"
      tabindex="0"
      @click="show"
      @keydown.enter.prevent="show"
      @keydown.space.prevent="show"
    >
      <span :class="label ? 'text-slate-800' : 'text-slate-400'">{{ label || placeholder }}</span>
      <span class="text-slate-400">▾</span>
    </div>
    <div v-if="open" class="absolute z-30 mt-1 w-full overflow-hidden rounded-md border border-[#ced4da] bg-white shadow-lg">
      <input v-model="query" class="w-full border-0 border-b border-black/5 px-3 py-2 text-sm outline-none" placeholder="Search…" autofocus>
      <ul class="max-h-56 overflow-y-auto py-1 text-sm">
        <li
          v-for="option in filtered"
          :key="option.value"
          class="cursor-pointer px-3 py-2 hover:bg-[#fff7ed]"
          :class="{ 'bg-[#fff7ed] font-semibold text-[#f97316]': option.value === modelValue }"
          @click="choose(option)"
        >
          {{ option.label }}
        </li>
        <li v-if="!filtered.length" class="px-3 py-2 text-slate-500">No matches</li>
      </ul>
    </div>
  </div>
</template>
