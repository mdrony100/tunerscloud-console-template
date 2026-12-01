<script setup>
import Icon from "../components/Icon.vue";
import { addons, plans } from "../data.js";

const tone = { grey: "border-slate-200", brand: "border-brand ring-2 ring-brand/30", blue: "border-blue-200", green: "border-emerald-200" };
</script>

<template>
  <div class="space-y-4">
    <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      <div v-for="plan in plans" :key="plan.name" class="card flex flex-col" :class="tone[plan.tone]">
        <div class="card-body flex-1">
          <div class="flex items-center justify-between">
            <h2 class="text-base font-semibold text-slate-800">{{ plan.name }}</h2>
            <span v-if="plan.featured" class="pill pill-orange">Most popular</span>
          </div>
          <p class="mt-1 text-xs text-slate-500">{{ plan.blurb }}</p>
          <p class="mt-3 text-2xl font-bold text-slate-800">
            <template v-if="plan.price">A${{ plan.price }}<span class="text-sm font-medium text-slate-500">/mo</span></template>
            <template v-else>Talk to us</template>
          </p>
          <ul class="mt-3 space-y-1.5 text-sm text-slate-600">
            <li v-for="line in plan.limits" :key="line" class="flex items-start gap-2">
              <span class="mt-0.5 text-emerald-600"><Icon name="check" :size="14" /></span>{{ line }}
            </li>
          </ul>
        </div>
        <div class="flex gap-2 border-t border-black/10 p-3">
          <button class="btn btn-light flex-1 justify-center" type="button"><Icon name="pencil" :size="14" /> Edit</button>
          <button class="btn btn-brand flex-1 justify-center" type="button">Limits</button>
        </div>
      </div>
    </div>

    <div class="grid gap-4 lg:grid-cols-2">
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Add-ons</h2>
          <button class="btn btn-light" type="button"><Icon name="plus" :size="14" /> New add-on</button>
        </div>
        <table class="table">
          <thead><tr><th>Add-on</th><th class="num">Price</th><th>Unit</th><th class="w-16" /></tr></thead>
          <tbody>
            <tr v-for="row in addons" :key="row.name">
              <td class="font-medium text-slate-800">{{ row.name }}</td>
              <td class="num">{{ row.price }}</td>
              <td class="text-slate-500">{{ row.unit }}</td>
              <td>
                <div class="flex justify-end">
                  <button class="icon-btn" type="button" title="Edit add-on"><Icon name="pencil" :size="16" /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-header"><h2 class="card-title">Trial rules</h2></div>
        <div class="card-body space-y-3 text-sm">
          <label class="block">
            <span class="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Trial length</span>
            <input class="w-full rounded-md border border-black/15 px-3 py-2" value="14 days">
          </label>
          <label class="block">
            <span class="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Credit cap during trial</span>
            <input class="w-full rounded-md border border-black/15 px-3 py-2" value="25 files">
          </label>
          <label class="flex items-center gap-2">
            <input type="checkbox" checked class="h-4 w-4 accent-brand">
            <span>Require a card before the trial starts</span>
          </label>
          <label class="flex items-center gap-2">
            <input type="checkbox" class="h-4 w-4 accent-brand">
            <span>Auto-suspend when the trial ends unpaid</span>
          </label>
          <button class="btn btn-brand" type="button">Save trial rules</button>
        </div>
      </div>
    </div>
  </div>
</template>
