<script setup>
import { computed } from "vue";
import Icon from "../components/Icon.vue";
import { all as pages } from "../registry.js";

const props = defineProps({ page: { type: String, required: true } });
const config = computed(() => pages[props.page]);

const tone = (status) => {
  const value = String(status || "").toLowerCase();
  if (/ok|live|healthy|paid|active|sent|succeeded|verified/.test(value)) return "text-emerald-600 bg-emerald-50 ring-emerald-200";
  if (/warn|pending|retry|trial|due|scheduled|off|test/.test(value)) return "text-amber-600 bg-amber-50 ring-amber-200";
  if (/fail|down|stuck|overdue|denied|error|expired/.test(value)) return "text-rose-600 bg-rose-50 ring-rose-200";
  return "text-slate-600 bg-slate-100 ring-slate-200";
};
</script>

<template>
  <div class="space-y-4">
    <div
      v-if="config.intro"
      class="text-sm text-slate-500"
    >
      {{ config.intro }}
    </div>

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
          class="rounded-lg border border-black/10 bg-white p-4 shadow-sm"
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
          <p class="mt-2 text-2xl font-semibold text-slate-800">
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
        class="rounded-lg border border-black/10 bg-white shadow-sm"
      >
        <header class="flex items-center justify-between border-b border-black/5 px-4 py-3">
          <h2 class="text-sm font-semibold text-slate-700">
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
              class="mt-1 w-full rounded-md border border-black/15 bg-slate-50 px-3 py-2 text-sm text-slate-700 focus:border-brand focus:bg-white focus:outline-none"
              readonly
            >
            <span
              v-if="field.hint"
              class="mt-1 block text-[11px] text-slate-400"
            >{{ field.hint }}</span>
          </label>
        </div>
        <footer class="flex justify-end gap-2 border-t border-black/5 px-4 py-3">
          <button
            class="rounded-md border border-black/15 px-3 py-1.5 text-sm text-slate-600"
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
        class="rounded-lg border border-black/10 bg-white shadow-sm"
      >
        <header class="border-b border-black/5 px-4 py-3">
          <h2 class="text-sm font-semibold text-slate-700">
            {{ block.title }}
          </h2>
        </header>
        <ul class="space-y-3 p-4">
          <li
            v-for="item in block.items"
            :key="item.label"
            class="grid grid-cols-[minmax(110px,180px)_1fr_auto] items-center gap-3 text-sm"
          >
            <span class="text-slate-600">{{ item.label }}</span>
            <span class="h-2 overflow-hidden rounded-full bg-slate-100">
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
        class="rounded-lg border border-black/10 bg-white shadow-sm"
      >
        <header class="border-b border-black/5 px-4 py-3">
          <h2 class="text-sm font-semibold text-slate-700">
            {{ block.title }}
          </h2>
        </header>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-500">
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
                class="border-t border-black/5"
              >
                <td
                  v-for="column in block.columns"
                  :key="column.key"
                  class="px-4 py-2.5 text-slate-600"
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

    <p
      v-if="config.footnote"
      class="flex items-center gap-2 text-xs text-slate-400"
    >
      <Icon
        name="shield"
        :size="14"
      />
      {{ config.footnote }}
    </p>
  </div>
</template>
