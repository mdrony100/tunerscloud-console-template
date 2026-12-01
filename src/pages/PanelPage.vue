<script setup>
import { computed } from "vue";
import { all as pages } from "../registry.js";

const props = defineProps({ page: { type: String, required: true } });
const config = computed(() => pages[props.page]);

const tone = (status) => {
  const value = String(status || "").toLowerCase();
  if (/ok|live|healthy|paid|active|sent|succeeded|verified/.test(value)) return "text-emerald-200 bg-emerald-950 ring-emerald-800";
  if (/warn|pending|retry|trial|due|scheduled|off|test/.test(value)) return "text-amber-200 bg-amber-950 ring-amber-800";
  if (/fail|down|stuck|overdue|denied|error|expired/.test(value)) return "text-rose-200 bg-rose-950 ring-rose-800";
  return "text-slate-200 bg-white/10 ring-white/15";
};
</script>

<template>
  <div class="space-y-4">
    <template
      v-for="(block, index) in config.blocks"
      :key="index"
    >
      <div
        v-if="block.type === 'tiles'"
        class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        <div
          v-for="tile in block.items"
          :key="tile.label"
          class="rounded-lg border border-white/10 bg-[#171c24] p-4 shadow-sm"
        >
          <div class="flex items-start justify-between">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {{ tile.label }}
            </p>
            <span
              v-if="tile.status"
              class="rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1"
              :class="tone(tile.status)"
            >{{ tile.status }}</span>
          </div>
          <p class="mt-2 text-2xl font-semibold text-white">
            {{ tile.value }}
          </p>
          <p
            v-if="tile.hint"
            class="mt-1 text-xs text-slate-400"
          >
            {{ tile.hint }}
          </p>
        </div>
      </div>

      <section
        v-else-if="block.type === 'form'"
        class="rounded-lg border border-white/10 bg-[#171c24] shadow-sm"
      >
        <header class="flex items-center justify-between border-b border-white/5 px-4 py-3">
          <h2 class="text-sm font-semibold text-slate-200">
            {{ block.title }}
          </h2>
          <span
            v-if="block.status"
            class="rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1"
            :class="tone(block.status)"
          >{{ block.status }}</span>
        </header>
        <div class="grid gap-4 p-4 md:grid-cols-2">
          <label
            v-for="field in block.fields"
            :key="field.label"
            class="block"
          >
            <span class="text-xs font-medium text-slate-500">{{ field.label }}</span>
            <input
              :value="field.value"
              :type="field.type || 'text'"
              class="input mt-1"
              :placeholder="field.label || 'Value'"
              readonly
            >
            <span
              v-if="field.hint"
              class="mt-1 block text-[11px] text-slate-400"
            >{{ field.hint }}</span>
          </label>
        </div>
        <footer class="flex justify-end gap-2 border-t border-white/5 px-4 py-3">
          <button
            class="rounded-md border border-white/15 px-3 py-1.5 text-sm text-slate-300"
            type="button"
          >
            Test connection
          </button>
          <button
            class="rounded-md bg-brand px-3 py-1.5 text-sm font-semibold text-white"
            type="button"
          >
            Save
          </button>
        </footer>
      </section>

      <section
        v-else-if="block.type === 'bars'"
        class="rounded-lg border border-white/10 bg-[#171c24] shadow-sm"
      >
        <header class="border-b border-white/5 px-4 py-3">
          <h2 class="text-sm font-semibold text-slate-200">
            {{ block.title }}
          </h2>
        </header>
        <ul class="space-y-3 p-4">
          <li
            v-for="item in block.items"
            :key="item.label"
            class="grid grid-cols-[minmax(110px,180px)_1fr_auto] items-center gap-3 text-sm"
          >
            <span class="text-slate-300">{{ item.label }}</span>
            <span class="h-2 overflow-hidden rounded-full bg-white/10">
              <span
                class="block h-full rounded-full bg-brand"
                :style="{ width: Math.round((item.value / block.max) * 100) + '%' }"
              />
            </span>
            <span class="tabular-nums text-slate-500">{{ item.display || item.value }}</span>
          </li>
        </ul>
      </section>

      <section
        v-else-if="block.type === 'table'"
        class="rounded-lg border border-white/10 bg-[#171c24] shadow-sm"
      >
        <header class="border-b border-white/5 px-4 py-3">
          <h2 class="text-sm font-semibold text-slate-200">
            {{ block.title }}
          </h2>
        </header>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-white/5 text-left text-[11px] uppercase tracking-wider text-slate-500">
                <th
                  v-for="column in block.columns"
                  :key="column.key"
                  class="px-4 py-2 font-semibold"
                >
                  {{ column.label }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(row, rowIndex) in block.rows"
                :key="rowIndex"
                class="border-t border-white/5"
              >
                <td
                  v-for="column in block.columns"
                  :key="column.key"
                  class="px-4 py-2.5 text-slate-300"
                >
                  <span
                    v-if="column.type === 'status'"
                    class="rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1"
                    :class="tone(row[column.key])"
                  >{{ row[column.key] }}</span>
                  <span v-else>{{ row[column.key] }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

  </div>
</template>
