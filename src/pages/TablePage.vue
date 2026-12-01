<script setup>
import { computed, ref, watch } from "vue";
import DataTable from "../components/DataTable.vue";
import { all as pages } from "../registry.js";
import { useRouter } from "vue-router";
import { removeTicket, tickets } from "../store.js";

const router = useRouter();
const isTickets = computed(() => props.page === "tickets");

const props = defineProps({ page: { type: String, required: true } });
const config = computed(() => pages[props.page]);
const active = ref(0);
const liveRows = computed(() => (isTickets.value ? tickets : pages[props.page].tabs[active.value].rows));
const primary = computed(() => (isTickets.value ? { label: "New ticket", icon: "plus", to: "/tickets/new" } : pages[props.page].primary));

function onAction({ row, action }) {
  if (!isTickets.value) return;
  const id = row.id || row.ref;
  if (action.icon === "eye") router.push(`/tickets/${id}`);
  else if (action.icon === "pencil") router.push(`/tickets/${id}/edit`);
  else if (action.icon === "trash") removeTicket(id);
}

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
      :rows="liveRows"
      :actions="config.actions"
      :primary="primary"
      @action="onAction"
    />
  </div>
</template>
