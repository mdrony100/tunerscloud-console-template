<script setup>
import { computed, ref } from "vue";
import Icon from "../components/Icon.vue";

const brands = {
  stripe: {
    name: "Stripe",
    tagline: "Cards, Apple Pay and Google Pay through Stripe Checkout",
    colour: "#635bff",
    icon: "https://cdn.simpleicons.org/stripe/ffffff",
    fields: [
      { key: "publishable", label: "Publishable key", value: "pk_live_51Qa8kL2fR9mT4x", hint: "Used by the supplier checkout" },
      { key: "secret", label: "Secret key", value: "sk_live_••••••••••••••••7f2c", hint: "Rotated 2026-11-12", masked: true },
      { key: "webhook", label: "Webhook secret", value: "whsec_••••••••••••9a41", hint: "Endpoint /api/stripe/webhook", masked: true },
      { key: "fee", label: "Application fee (bps)", value: "120", hint: "Platform share on dealer credit sales" },
    ],
  },
  paypal: {
    name: "PayPal",
    tagline: "PayPal balance and cards through the PayPal REST app",
    colour: "#003087",
    icon: "https://cdn.simpleicons.org/paypal/ffffff",
    fields: [
      { key: "client", label: "Client ID", value: "AY7c9Qk2mVb4Lp0rTn8sXw", hint: "AU merchant · REST app" },
      { key: "secret", label: "Secret", value: "EL••••••••••••••••••3kd", hint: "Rotated 2026-10-28", masked: true },
      { key: "webhook", label: "Webhook ID", value: "7XK9-2MQ4-88LP", hint: "Endpoint /api/paypal/webhook" },
      { key: "mode", label: "Mode", value: "live", hint: "sandbox for supplier trials" },
    ],
  },
};

const connected = ref(["stripe", "paypal"]);
const picker = ref(false);
const mode = ref("live");
const saved = ref("");

const rows = ref([
  { supplier: "zentune", stripe: "Allowed", paypal: "Allowed", status: "Active" },
  { supplier: "torquehaus", stripe: "Allowed", paypal: "Not allowed", status: "Active" },
  { supplier: "remapworks", stripe: "Allowed", paypal: "Allowed", status: "Active" },
  { supplier: "diesel-lab", stripe: "Not allowed", paypal: "Allowed", status: "Trial" },
]);

const available = computed(() => Object.keys(brands).filter((key) => !connected.value.includes(key)));

function add(key) {
  connected.value.push(key);
  picker.value = false;
  saved.value = `${brands[key].name} connected. Add the webhook endpoint in the ${brands[key].name} dashboard to start receiving events.`;
}

function remove(key) {
  connected.value = connected.value.filter((item) => item !== key);
  saved.value = `${brands[key].name} disconnected. Suppliers can no longer choose it at checkout.`;
}

function save(key) {
  saved.value = `${brands[key].name} settings saved.`;
}
</script>

<template>
  <div class="space-y-3">
    <p class="max-w-3xl text-sm text-slate-300">
      Keys, webhook health and the gateways each supplier is allowed to use.
    </p>

    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex flex-wrap items-center gap-2">
        <span class="pill pill-green">Stripe live</span>
        <span class="pill pill-blue">PayPal live</span>
        <span class="pill pill-grey">Test mode off</span>
      </div>
      <button class="btn btn-brand" type="button" @click="picker = true">
        <Icon name="plus" :size="15" /> Add payment gateway
      </button>
    </div>

    <div v-if="saved" class="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
      {{ saved }}
    </div>

    <div class="grid gap-3 lg:grid-cols-2">
      <div v-for="key in connected" :key="key" class="card">
        <div class="card-header flex items-center gap-3">
          <span
            class="flex h-9 w-9 items-center justify-center rounded-lg"
            :style="{ background: brands[key].colour }"
          >
            <img :src="brands[key].icon" :alt="brands[key].name" class="h-5 w-5">
          </span>
          <span class="flex-1">
            <span class="block font-semibold text-white">{{ brands[key].name }}</span>
            <span class="block text-xs text-slate-500">{{ brands[key].tagline }}</span>
          </span>
          <span class="pill pill-green">Connected</span>
        </div>

        <div class="space-y-3 p-4">
          <label v-for="field in brands[key].fields" :key="field.key" class="block">
            <span class="label">{{ field.label }}</span>
            <input class="input" type="text" :value="field.value" :readonly="field.masked" :placeholder="field.label">
            <span class="form-text">{{ field.hint }}</span>
          </label>

          <div class="flex items-center gap-3">
            <label class="form-check">
              <input v-model="mode" type="radio" value="test"> Test mode
            </label>
            <label class="form-check">
              <input v-model="mode" type="radio" value="live"> Live mode
            </label>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 px-4 py-3">
          <button class="btn btn-light" type="button" @click="save(key)">Test connection</button>
          <div class="flex gap-2">
            <button class="btn btn-light" type="button" @click="remove(key)">Disconnect</button>
            <button class="btn btn-brand" type="button" @click="save(key)">Save</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!connected.length" class="card">
      <div class="card-body text-sm text-slate-500">
        No gateway connected yet. Add Stripe or PayPal to start taking payments.
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="font-semibold">Allowed gateways</span>
        <span class="text-xs text-slate-500">Which gateways each supplier may offer</span>
      </div>
      <div class="overflow-x-auto">
        <table class="table w-full">
          <thead>
            <tr>
              <th>Supplier</th>
              <th>Stripe</th>
              <th>PayPal</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.supplier">
              <td class="font-medium text-white">{{ row.supplier }}</td>
              <td>
                <span class="pill" :class="row.stripe === 'Allowed' ? 'pill-green' : 'pill-grey'">{{ row.stripe }}</span>
              </td>
              <td>
                <span class="pill" :class="row.paypal === 'Allowed' ? 'pill-blue' : 'pill-grey'">{{ row.paypal }}</span>
              </td>
              <td><span class="pill pill-green">{{ row.status }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <p class="text-xs text-slate-500">
      Secrets are stored encrypted. Values here are masked and never printed in full.
    </p>

    <div v-if="picker" class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" @click.self="picker = false">
      <div class="w-full max-w-md rounded-lg bg-[#171c24] shadow-xl">
        <div class="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <span class="font-semibold text-white">Add payment gateway</span>
          <button class="icon-btn" type="button" aria-label="Close" @click="picker = false">
            <Icon name="x" :size="16" />
          </button>
        </div>
        <div class="space-y-2 p-4">
          <button
            v-for="key in available"
            :key="key"
            type="button"
            class="flex w-full items-center gap-3 rounded-lg border border-white/10 p-3 text-left hover:border-white/40 hover:bg-white/5"
            @click="add(key)"
          >
            <span class="flex h-10 w-10 items-center justify-center rounded-lg" :style="{ background: brands[key].colour }">
              <img :src="brands[key].icon" :alt="brands[key].name" class="h-5 w-5">
            </span>
            <span>
              <span class="block font-semibold text-white">{{ brands[key].name }}</span>
              <span class="block text-xs text-slate-500">{{ brands[key].tagline }}</span>
            </span>
          </button>
          <p v-if="!available.length" class="p-2 text-sm text-slate-500">
            Both gateways are already connected.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
