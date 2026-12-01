<script setup>
import { computed, ref } from "vue";
import Icon from "./Icon.vue";

const props = defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, required: true },
  actions: { type: Array, default: () => [] },
  primary: { type: Object, default: null },
  perPage: { type: Number, default: 8 },
});

const emit = defineEmits(["action", "open", "primary"]);

function run(row, action) {
  const destructive = action.icon === "trash" || action.tone === "danger";
  if (destructive) {
    const label = row.company || row.name || row.supplier || row.dealer || row.make || row.subject || row.title || row.code || row.flag || row.service || row.pack || "this record";
    const verb = action.label || "Delete";
    if (!window.confirm(`${verb} “${label}”?`)) return;
  }
  emit("action", { row, action });
}
const q = ref("");
const status = ref("all");
const page = ref(1);

const statuses = computed(() => {
  const key = props.columns.find((c) => c.type === "status")?.key;
  if (!key) return [];
  return [...new Set(props.rows.map((r) => r[key]))];
});

const filtered = computed(() => {
  const needle = q.value.trim().toLowerCase();
  const statusKey = props.columns.find((c) => c.type === "status")?.key;
  return props.rows.filter((row) => {
    if (status.value !== "all" && statusKey && row[statusKey] !== status.value) return false;
    if (!needle) return true;
    return Object.values(row).some((v) => String(v).toLowerCase().includes(needle));
  });
});

const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / props.perPage)));
const visible = computed(() => filtered.value.slice((page.value - 1) * props.perPage, page.value * props.perPage));

const tones = {
  green: ["Active", "Verified", "Paid", "Imported", "Current", "Licensed", "Accepted", "On", "Closed"],
  amber: ["Trial", "Invited", "Pending", "Review", "Issuing", "Quota", "Waiting", "Retrying", "Quoted", "Test", "Example", "Open"],
  red: ["Past due", "Failed", "Rejected", "Declined", "Stuck", "Final notice", "High"],
  grey: ["Suspended", "Disabled", "Expired", "Refunded", "Archived", "None", "Off", "Low"],
};

function pill(value) {
  const key = Object.keys(tones).find((tone) => tones[tone].includes(value));
  return `pill pill-${key || "grey"}`;
}
</script>

<template>
  <div class="card">
    <div class="card-header flex-wrap">
      <div class="flex items-center gap-2">
        <label class="relative">
          <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"><Icon name="search" :size="15" /></span>
          <input
            v-model="q"
            type="search"
            placeholder="Search…"
            class="w-56 rounded-md border border-white/15 bg-[#171c24] py-1.5 pl-8 pr-3 text-sm outline-none focus:border-white/40"
            @input="page = 1"
          >
        </label>
        <select
          v-if="statuses.length"
          v-model="status"
          class="rounded-md border border-white/15 bg-[#171c24] px-2 py-1.5 text-sm outline-none focus:border-white/40"
          @change="page = 1"
         placeholder="Choose…">
          <option value="all">All statuses</option>
          <option v-for="s in statuses" :key="s" :value="s">{{ s }}</option>
        </select>
        <button class="btn btn-light" type="button"><Icon name="filter" :size="15" /> Filters</button>
        <button class="btn btn-light" type="button"><Icon name="download" :size="15" /> Export</button>
      </div>
      <RouterLink v-if="primary && primary.to" :to="primary.to" class="btn btn-brand">
        <Icon :name="primary.icon" :size="15" /> {{ primary.label }}
      </RouterLink>
      <button v-else-if="primary" class="btn btn-brand" type="button" @click="emit('primary')">
        <Icon :name="primary.icon" :size="15" /> {{ primary.label }}
      </button>
    </div>

    <div class="overflow-x-auto">
      <table class="table">
        <thead>
          <tr>
            <th v-for="col in columns" :key="col.key" :class="{ num: col.type === 'num' }">{{ col.label }}</th>
            <th v-if="actions.length" class="w-32 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in visible" :key="index">
            <td v-for="col in columns" :key="col.key" :class="{ num: col.type === 'num' }">
              <span v-if="col.type === 'status'" :class="pill(row[col.key])">{{ row[col.key] }}</span>
              <span v-else-if="col.type === 'sub'" class="block">
                <span class="block font-semibold text-white">{{ row[col.key] }}</span>
                <span class="block text-xs text-slate-500">{{ row[col.sub] }}</span>
              </span>
              <code v-else-if="col.type === 'mono'" class="rounded bg-white/10 px-1.5 py-0.5 text-xs text-slate-200">{{ row[col.key] }}</code>
              <span v-else>{{ row[col.key] }}</span>
            </td>
            <td v-if="actions.length">
              <div class="flex items-center justify-end gap-0.5">
                <button
                  v-for="action in actions"
                  @click="run(row, action)"
                  :key="action.label"
                  class="icon-btn"
                  :class="{ 'is-danger': action.tone === 'danger' }"
                  type="button"
                  :title="action.label"
                  :aria-label="action.label"
                >
                  <Icon :name="action.icon" :size="16" />
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="!visible.length">
            <td :colspan="columns.length + (actions.length ? 1 : 0)" class="py-10 text-center text-sm text-slate-500">
              Nothing matches that search.
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-sm text-slate-300">
      <span>{{ filtered.length }} records</span>
      <div class="flex items-center gap-1">
        <button class="btn btn-light" type="button" :disabled="page === 1" @click="page = Math.max(1, page - 1)">Previous</button>
        <span class="px-2">Page {{ page }} of {{ pages }}</span>
        <button class="btn btn-light" type="button" :disabled="page === pages" @click="page = Math.min(pages, page + 1)">Next</button>
      </div>
    </div>
  </div>
</template>
