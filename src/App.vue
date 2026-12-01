<script setup>
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import nav from "./nav.js";
import Icon from "./components/Icon.vue";
import Breadcrumb from "./components/Breadcrumb.vue";

const route = useRoute();
const base = import.meta.env.BASE_URL;
const drawer = ref(false);
const filter = ref("");

const groups = computed(() => {
  const needle = filter.value.trim().toLowerCase();
  if (!needle) return nav;
  return nav
    .map((group) => ({ ...group, items: group.items.filter((item) => item.label.toLowerCase().includes(needle)) }))
    .filter((group) => group.items.length);
});

const title = computed(() => route.meta.title || "Dashboard");
</script>

<template>
  <div class="min-h-screen bg-canvas text-slate-200">
    <header class="fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-3 bg-ink px-3 text-white shadow-sm">
      <button class="rounded p-1.5 hover:bg-white/10 lg:hidden" type="button" aria-label="Toggle menu" @click="drawer = !drawer">
        <Icon name="menu" :size="20" />
      </button>
      <RouterLink to="/dashboard" class="flex items-center gap-2 pr-2">
        <img :src="`${base}brand/logo.png`" alt="TunersCloud" class="h-7 w-auto">
      </RouterLink>

      <label class="relative ml-auto hidden md:block">
        <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/50"><Icon name="search" :size="15" /></span>
        <input
          type="search"
          placeholder="Search suppliers, dealers, invoices"
          class="w-72 rounded-md border border-white/15 bg-white/10 py-1.5 pl-8 pr-3 text-sm text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none"
        >
      </label>

      <button class="relative rounded p-1.5 hover:bg-white/10" type="button" aria-label="Alerts">
        <Icon name="bell" :size="19" />
        <span class="absolute -right-0.5 -top-0.5 rounded-full bg-brand px-1 text-[10px] font-bold text-white">7</span>
      </button>
      <button class="rounded p-1.5 hover:bg-white/10" type="button" aria-label="Help">
        <Icon name="lifebuoy" :size="19" />
      </button>
      <div class="flex items-center gap-2 border-l border-white/15 pl-3">
        <img :src="`${base}brand/icon.png`" alt="" class="h-8 w-8 rounded-full bg-brand object-contain p-0.5">
        <div class="hidden leading-tight sm:block">
          <p class="text-sm font-semibold">Rony Mia</p>
          <p class="text-[11px] text-white/60">Owner</p>
        </div>
        <Icon name="chevron" :size="14" class="text-white/60" />
      </div>
    </header>

    <aside
      class="fixed bottom-0 left-0 top-14 z-30 w-64 overflow-y-auto bg-ink pb-4 transition-transform lg:translate-x-0"
      :class="drawer ? 'translate-x-0' : '-translate-x-full'"
    >
      <label class="relative m-2 block">
        <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/40"><Icon name="search" :size="14" /></span>
        <input
          v-model="filter"
          type="search"
          placeholder="Filter menu…"
          aria-label="Filter navigation"
          class="w-full rounded-md border border-white/15 bg-white/10 py-1.5 pl-8 pr-3 text-sm text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
        >
      </label>

      <nav v-for="group in groups" :key="group.label">
        <p class="nav-section">{{ group.label }}</p>
        <RouterLink
          v-for="item in group.items"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          active-class="is-active"
          @click="drawer = false"
        >
          <Icon :name="item.icon" :size="17" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>
    </aside>

    <div
      v-if="drawer"
      class="fixed inset-0 top-14 z-20 bg-black/40 lg:hidden"
      @click="drawer = false"
    />

    <div class="flex min-h-screen flex-col pt-14 lg:ml-64">
      <div class="border-b border-white/10 px-4 py-3">
        <Breadcrumb />
        <h1 class="text-xl font-semibold text-white">{{ title }}</h1>
      </div>

      <main class="flex-1 p-4">
        <RouterView />
      </main>

      <footer class="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-sm text-slate-400">
        <span>© 2026 <strong class="text-white">TunersCloud</strong></span>
        <span class="flex items-center gap-3">
          <a href="#" class="hover:text-white">Docs</a>
          <a href="#" class="hover:text-white">Support</a>
          <span class="text-slate-500">Version 1.0.0</span>
        </span>
      </footer>
    </div>
  </div>
</template>
