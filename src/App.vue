<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import nav from "./nav.js";
import Icon from "./components/Icon.vue";
import Breadcrumb from "./components/Breadcrumb.vue";
import { pages } from "./data.js";
import { rowsFor } from "./store.js";

const route = useRoute();
const router = useRouter();
const base = import.meta.env.BASE_URL;
const shell = ref(null);
const drawer = ref(false);
const filter = ref("");
const query = ref("");
const menu = ref("");
const toast = ref("");
const notifications = ref([
  { id: 1, title: "Payment failed", detail: "Diesel Dynamics · card declined", to: "/billing?tab=failed-payments", when: "12 min ago", unread: true },
  { id: 2, title: "Ticket opened", detail: "Zen Tune · credits not applied", to: "/support", when: "3 h ago", unread: true },
  { id: 3, title: "Domain check failed", detail: "dieseldyn.com.au DNS", to: "/domains", when: "1 d ago", unread: true },
  { id: 4, title: "Supplier awaiting approval", detail: "Alpine Tuning", to: "/suppliers", when: "2 h ago", unread: true },
  { id: 5, title: "File job stuck", detail: "J-10428 · WinOLS read", to: "/support?tab=stuck-file-jobs", when: "46 h ago", unread: true },
  { id: 6, title: "Invoice overdue", detail: "INV-2026-0145 · northern-tune", to: "/invoices/INV-2026-0145", when: "5 d ago", unread: true },
  { id: 7, title: "Staff invite pending", detail: "Priya Nair has not signed in", to: "/settings?tab=staff", when: "1 w ago", unread: true },
]);

const isLogin = computed(() => route.path === "/login");
const title = computed(() => route.meta.title || "Dashboard");
const unreadCount = computed(() => notifications.value.filter((item) => item.unread).length);

const groups = computed(() => {
  const needle = filter.value.trim().toLowerCase();
  if (!needle) return nav;
  return nav
    .map((group) => ({ ...group, items: group.items.filter((item) => item.label.toLowerCase().includes(needle)) }))
    .filter((group) => group.items.length);
});

function byId(rows, id) {
  const map = new Map();
  for (const row of rows) {
    const key = String(id(row) || "");
    if (key && !map.has(key)) map.set(key, row);
  }
  return [...map.values()];
}

const catalogue = computed(() => {
  const suppliers = byId(
    [...pages.suppliers.tabs.flatMap((tab) => tab.rows), ...rowsFor("suppliers")],
    (row) => row.slug || row.id,
  ).map((row) => ({
    type: "Suppliers",
    title: row.company,
    detail: row.slug || row.plan || "",
    to: `/suppliers/${encodeURIComponent(row.slug || row.id)}/edit`,
    haystack: `${row.company} ${row.slug} ${row.plan} ${row.country || ""}`,
  }));
  const dealers = byId(
    [...pages.dealers.tabs.flatMap((tab) => tab.rows), ...rowsFor("dealers")],
    (row) => row.email || row.id,
  ).map((row) => ({
    type: "Dealers",
    title: row.name,
    detail: row.email || row.supplier || "",
    to: `/dealers/${encodeURIComponent(row.email || row.id)}`,
    haystack: `${row.name} ${row.email} ${row.supplier}`,
  }));
  const invoices = byId(
    [...pages.invoices.tabs.flatMap((tab) => tab.rows), ...rowsFor("invoices")],
    (row) => row.no || row.id,
  ).map((row) => ({
    type: "Invoices",
    title: row.no,
    detail: `${row.supplier} · ${row.status}`,
    to: `/invoices/${encodeURIComponent(row.no || row.id)}`,
    haystack: `${row.no} ${row.supplier} ${row.status}`,
  }));
  return { Suppliers: suppliers, Dealers: dealers, Invoices: invoices };
});

const searchGroups = computed(() => {
  const needle = query.value.trim().toLowerCase();
  if (!needle) return [];
  return ["Suppliers", "Dealers", "Invoices"]
    .map((type) => ({
      type,
      items: catalogue.value[type].filter((item) => item.haystack.toLowerCase().includes(needle)).slice(0, 6),
    }))
    .filter((group) => group.items.length);
});

const flatResults = computed(() => searchGroups.value.flatMap((group) => group.items));

function flash(message) {
  toast.value = message;
  window.setTimeout(() => {
    if (toast.value === message) toast.value = "";
  }, 2400);
}

function closeMenus() {
  menu.value = "";
}

function toggle(name) {
  menu.value = menu.value === name ? "" : name;
}

function go(item) {
  closeMenus();
  query.value = "";
  drawer.value = false;
  router.push(item.to);
}

function onSearchKey(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    if (flatResults.value[0]) go(flatResults.value[0]);
  } else if (event.key === "Escape") {
    query.value = "";
    if (menu.value === "search") menu.value = "";
  }
}

function markAllRead() {
  notifications.value = notifications.value.map((item) => ({ ...item, unread: false }));
}

function openNotification(item) {
  notifications.value = notifications.value.map((row) => (row.id === item.id ? { ...row, unread: false } : row));
  go(item);
}

function signOut() {
  closeMenus();
  router.push("/login");
}

function onPointer(event) {
  if (!shell.value?.contains(event.target)) closeMenus();
}

function onKey(event) {
  if (event.key === "Escape") closeMenus();
}

watch(query, (value) => {
  if (value.trim()) menu.value = "search";
  else if (menu.value === "search") menu.value = "";
});

watch(() => route.fullPath, () => {
  closeMenus();
  drawer.value = false;
});

onMounted(() => {
  document.addEventListener("pointerdown", onPointer);
  document.addEventListener("keydown", onKey);
});
onBeforeUnmount(() => {
  document.removeEventListener("pointerdown", onPointer);
  document.removeEventListener("keydown", onKey);
});
</script>

<template>
  <RouterView v-if="isLogin" />
  <div v-else class="min-h-screen bg-canvas text-slate-200">
    <header ref="shell" class="fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-2 bg-ink px-3 text-white shadow-sm">
      <div class="flex w-auto min-w-0 items-center gap-2 lg:w-64 lg:shrink-0">
        <button class="rounded p-1.5 hover:bg-white/10 lg:hidden" type="button" title="Toggle menu" aria-label="Toggle menu" @click="drawer = !drawer">
          <Icon name="menu" :size="20" />
        </button>
        <RouterLink to="/dashboard" class="min-w-0" title="TunersCloud" aria-label="TunersCloud home">
          <img :src="`${base}brand/logo-on-dark-white.png`" alt="TunersCloud" class="h-8 w-auto max-w-[5.75rem] object-contain object-left sm:max-w-[11rem] lg:max-w-[13.5rem]">
        </RouterLink>
      </div>

      <label class="relative ml-1 w-28 min-w-0 shrink sm:ml-2 sm:w-56 lg:w-72">
        <span class="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-white/50"><Icon name="search" :size="15" /></span>
        <input
          v-model="query"
          type="search"
          placeholder="Search suppliers, dealers, invoices"
          aria-label="Search suppliers, dealers, invoices"
          :aria-expanded="menu === 'search'"
          class="w-full rounded-md border border-white/15 bg-white/10 py-1.5 pl-8 pr-3 text-sm text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none"
          @focus="query.trim() && (menu = 'search')"
          @keydown="onSearchKey"
        >
        <div
          v-if="menu === 'search'"
          class="absolute left-0 right-0 top-full z-50 mt-1 max-h-80 overflow-y-auto rounded-md border border-white/10 bg-[#171c24] py-1 text-sm shadow-xl"
          role="listbox"
        >
          <p v-if="!flatResults.length" class="px-3 py-2 text-slate-400">No matches</p>
          <div v-for="group in searchGroups" :key="group.type" class="py-1">
            <p class="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{{ group.type }}</p>
            <button
              v-for="item in group.items"
              :key="item.to + item.title"
              type="button"
              class="block w-full px-3 py-2 text-left hover:bg-white/10"
              @click="go(item)"
            >
              <span class="block text-white">{{ item.title }}</span>
              <span class="block text-xs text-slate-400">{{ item.detail }}</span>
            </button>
          </div>
        </div>
      </label>

      <div class="relative ml-auto flex shrink-0 items-center">
        <button class="relative rounded p-1.5 hover:bg-white/10" type="button" title="Notifications" aria-label="Notifications" :aria-expanded="menu === 'alerts'" @click="toggle('alerts')">
          <Icon name="bell" :size="19" />
          <span v-if="unreadCount" class="absolute -right-0.5 -top-0.5 rounded-full bg-brand px-1 text-[10px] font-bold text-white">{{ unreadCount }}</span>
        </button>
        <button class="rounded p-1.5 hover:bg-white/10" type="button" title="Settings" aria-label="Settings" :aria-expanded="menu === 'help'" @click="toggle('help')">
          <Icon name="settings" :size="19" />
        </button>
        <button class="flex items-center gap-2 rounded py-1 pl-1 pr-1 hover:bg-white/10" type="button" title="Account menu" aria-label="Account menu for Rony Mia" :aria-expanded="menu === 'account'" @click="toggle('account')">
          <img :src="`${base}brand/icon.png`" alt="" class="h-8 w-8 rounded-full bg-brand object-contain p-0.5">
          <span class="hidden leading-tight sm:block text-left">
            <span class="block text-sm font-semibold">Rony Mia</span>
            <span class="block text-[11px] text-white/60">Owner</span>
          </span>
          <Icon name="chevron" :size="14" class="text-white/60" />
        </button>
        <div v-if="menu === 'alerts'" class="absolute right-0 top-full z-50 mt-1 w-80 max-w-[calc(100vw-1.5rem)] rounded-md border border-white/10 bg-[#171c24] shadow-xl">
          <div class="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <p class="text-sm font-semibold text-white">Notifications</p>
            <button class="text-xs font-semibold text-white underline" type="button" @click="markAllRead">Mark all read</button>
          </div>
          <ul class="max-h-80 overflow-y-auto">
            <li v-for="item in notifications" :key="item.id">
              <button type="button" class="block w-full px-3 py-2 text-left hover:bg-white/10" @click="openNotification(item)">
                <span class="flex items-center justify-between gap-2">
                  <span class="text-sm text-white">{{ item.title }}</span>
                  <span v-if="item.unread" class="h-2 w-2 rounded-full bg-brand" />
                </span>
                <span class="block text-xs text-slate-400">{{ item.detail }}</span>
                <span class="block text-[11px] text-slate-500">{{ item.when }}</span>
              </button>
            </li>
          </ul>
          <div class="border-t border-white/10 px-3 py-2">
            <RouterLink to="/support" class="text-sm font-semibold text-white underline" @click="closeMenus">View all</RouterLink>
          </div>
        </div>
        <div v-if="menu === 'help'" class="absolute right-0 top-full z-50 mt-1 w-48 max-w-[calc(100vw-1.5rem)] rounded-md border border-white/10 bg-[#171c24] py-1 text-sm shadow-xl">
          <RouterLink to="/settings" class="block px-3 py-2 text-white hover:bg-white/10" @click="closeMenus">Settings</RouterLink>
          <button class="block w-full px-3 py-2 text-left text-white hover:bg-white/10" type="button" @click="closeMenus(); flash('Help docs are not connected in this template.')">Help</button>
        </div>
        <div v-if="menu === 'account'" class="absolute right-0 top-full z-50 mt-1 w-48 max-w-[calc(100vw-1.5rem)] rounded-md border border-white/10 bg-[#171c24] py-1 text-sm shadow-xl">
          <RouterLink to="/profile" class="block px-3 py-2 text-white hover:bg-white/10" @click="closeMenus">Profile</RouterLink>
          <RouterLink to="/settings" class="block px-3 py-2 text-white hover:bg-white/10" @click="closeMenus">Settings</RouterLink>
          <RouterLink to="/settings?tab=staff" class="block px-3 py-2 text-white hover:bg-white/10" @click="closeMenus">Staff & roles</RouterLink>
          <button class="block w-full px-3 py-2 text-left text-white hover:bg-white/10" type="button" @click="signOut">Sign out</button>
        </div>
      </div>
    </header>

    <aside
      class="fixed bottom-0 left-0 top-14 z-30 w-64 overflow-y-auto bg-ink pb-4 transition-transform lg:translate-x-0"
      :class="drawer ? 'translate-x-0' : '-translate-x-full'"
    >
      <label class="relative m-2 block">
        <span class="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-white/40"><Icon name="search" :size="14" /></span>
        <input
          v-model="filter"
          type="search"
          placeholder="Filter menu…"
          aria-label="Filter navigation"
          class="w-full rounded-md border border-white/15 bg-white/10 py-1.5 pl-8 pr-3 text-sm text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
        >
      </label>
      <p v-if="filter.trim() && !groups.length" class="px-4 py-2 text-sm text-slate-400">No menu matches</p>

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

    <div v-if="drawer" class="fixed inset-0 top-14 z-20 bg-black/40 lg:hidden" @click="drawer = false" />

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

    <div v-if="toast" class="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-[#343a40] px-4 py-2 text-sm text-white shadow-lg">{{ toast }}</div>
  </div>
</template>
