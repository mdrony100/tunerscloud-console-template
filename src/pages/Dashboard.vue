<script setup>
import { computed } from "vue";
import Icon from "../components/Icon.vue";
import { kpis, revenueSeries, revenueMonths, health, pages } from "../data.js";

const tones = {
  brand: "bg-orange-50 text-brand",
  blue: "bg-blue-50 text-blue-600",
  green: "bg-emerald-50 text-emerald-600",
  red: "bg-rose-50 text-rose-600",
};
const statusTone = { ok: "pill-green", warn: "pill-amber", bad: "pill-red" };

const w = 720;
const h = 180;
const max = Math.max(...revenueSeries);
const points = computed(() =>
  revenueSeries.map((v, i) => `${(i / (revenueSeries.length - 1)) * w},${h - (v / max) * (h - 24)}`).join(" "),
);
const area = computed(() => `0,${h} ${points.value} ${w},${h}`);

const signups = pages.suppliers.tabs[0].rows.slice(0, 5);
const stuck = pages.support.tabs[1].rows;
</script>

<template>
  <div class="space-y-4">
    <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <div v-for="kpi in kpis" :key="kpi.label" class="card">
        <div class="flex items-start justify-between p-4">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">{{ kpi.label }}</p>
            <p class="mt-1 text-2xl font-bold text-slate-800">{{ kpi.value }}</p>
            <p class="mt-1 text-xs text-slate-500">
              <span class="font-semibold text-emerald-600">{{ kpi.delta }}</span> {{ kpi.hint }}
            </p>
          </div>
          <span class="rounded-lg p-2.5" :class="tones[kpi.tone]"><Icon :name="kpi.icon" :size="22" /></span>
        </div>
      </div>
    </div>

    <div class="grid gap-4 xl:grid-cols-3">
      <div class="card xl:col-span-2">
        <div class="card-header">
          <h2 class="card-title">Revenue, last 12 months</h2>
          <span class="pill pill-green">+8.4% vs last year</span>
        </div>
        <div class="card-body">
          <svg :viewBox="`0 0 ${w} ${h}`" class="h-44 w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f97316" stop-opacity="0.28" />
                <stop offset="100%" stop-color="#f97316" stop-opacity="0" />
              </linearGradient>
            </defs>
            <polygon :points="area" fill="url(#fill)" />
            <polyline :points="points" fill="none" stroke="#f97316" stroke-width="2.5" stroke-linejoin="round" />
          </svg>
          <div class="mt-2 flex justify-between text-[11px] uppercase tracking-wide text-slate-400">
            <span v-for="m in revenueMonths" :key="m">{{ m }}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h2 class="card-title">System health</h2></div>
        <ul class="divide-y divide-slate-100">
          <li v-for="row in health" :key="row.name" class="flex items-center justify-between px-4 py-2.5">
            <div>
              <p class="text-sm font-medium text-slate-700">{{ row.name }}</p>
              <p class="text-xs text-slate-500">{{ row.value }}</p>
            </div>
            <span :class="['pill', statusTone[row.status]]">{{ row.status === "ok" ? "Healthy" : row.status === "warn" ? "Watching" : "Failing" }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="grid gap-4 xl:grid-cols-3">
      <div class="card xl:col-span-2">
        <div class="card-header">
          <h2 class="card-title">Newest suppliers</h2>
          <RouterLink to="/suppliers" class="text-sm font-semibold text-brand">View all</RouterLink>
        </div>
        <div class="overflow-x-auto">
          <table class="table">
            <thead>
              <tr><th>Supplier</th><th>Plan</th><th>Status</th><th class="num">Jobs 30d</th><th class="num">MRR</th></tr>
            </thead>
            <tbody>
              <tr v-for="row in signups" :key="row.slug">
                <td>
                  <span class="block font-semibold text-slate-800">{{ row.company }}</span>
                  <span class="block text-xs text-slate-500">{{ row.slug }}</span>
                </td>
                <td>{{ row.plan }}</td>
                <td><span class="pill pill-green">{{ row.status }}</span></td>
                <td class="num">{{ row.jobs }}</td>
                <td class="num">{{ row.mrr }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Jobs needing a nudge</h2>
          <span class="pill pill-red">{{ stuck.length }}</span>
        </div>
        <ul class="divide-y divide-slate-100">
          <li v-for="job in stuck" :key="job.reference" class="flex items-center justify-between px-4 py-2.5">
            <div>
              <code class="text-xs text-slate-700">{{ job.reference }}</code>
              <p class="text-xs text-slate-500">{{ job.supplier }} · {{ job.stage }}</p>
            </div>
            <span class="pill pill-red">{{ job.waiting }}</span>
          </li>
        </ul>
        <div class="border-t border-black/10 p-3">
          <RouterLink to="/support" class="btn btn-light w-full justify-center">Open support &amp; jobs</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
