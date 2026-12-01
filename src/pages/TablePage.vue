<script setup>
import { computed, ref, watch } from "vue";
import DataTable from "../components/DataTable.vue";
import { all as pages } from "../registry.js";

const props = defineProps({ page: { type: String, required: true } });
const config = computed(() => pages[props.page]);
const active = ref(0);

watch(config, () => (active.value = 0));
</script>

<template>
  <div class="space-y-3">
    <p class="max-w-3xl text-sm text-slate-600">{{ config.intro }}</p>

    <div v-if="config.tabs.length > 1" class="flex flex-wrap gap-1 border-b border-black/10">
      <button
        v-for="(tab, index) in config.tabs"
        :key="tab.label"
        type="button"
        class="-mb-px border-b-2 px-3 py-2 text-sm font-semibold"
        :class="index === active ? 'border-brand text-brand' : 'border-transparent text-slate-500 hover:text-slate-700'"
        @click="active = index"
      >
        {{ tab.label }}
        <span class="ml-1 rounded bg-slate-100 px-1.5 text-xs text-slate-600">{{ tab.rows.length }}</span>
      </button>
    </div>

    <DataTable
      :columns="config.tabs[active].columns"
      :rows="config.tabs[active].rows"
      :actions="config.actions"
      :primary="config.primary"
    />
  </div>
</template>
