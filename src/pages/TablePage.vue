<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import DataTable from "../components/DataTable.vue";
import VehicleTree from "./VehicleTree.vue";
import { all as pages } from "../registry.js";
import forms from "../forms.js";
import { RECORD_PAGES, removeRecord, removeTicket, rowsFor, saveRecord, tickets } from "../store.js";

const props = defineProps({ page: { type: String, required: true } });
const route = useRoute();
const router = useRouter();
const config = computed(() => pages[props.page]);

function slug(label) {
  return String(label || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function indexFor(tab) {
  const tabs = config.value?.tabs ?? [];
  if (!tab) return 0;
  const found = tabs.findIndex((item) => item.key === tab || slug(item.label) === tab);
  return found >= 0 ? found : 0;
}
const active = ref(0);
const activeTab = computed(() => config.value?.tabs?.[active.value] ?? { label: "", columns: [], rows: [] });
function selectTab(index) {
  active.value = index;
  const tab = config.value.tabs[index];
  router.replace({ query: { ...route.query, tab: tab.key || slug(tab.label) } });
}
const isTickets = computed(() => props.page === "tickets");
const isTx = computed(() => props.page === "transactions");
const managed = computed(() => RECORD_PAGES.includes(props.page));
const isWallets = computed(() => props.page === "wallets");
const isWidgets = computed(() => props.page === "widgets");
const isVehicles = computed(() => props.page === "vehicleData");
const isFlags = computed(() => props.page === "flags");
const isCatalogue = computed(() => props.page === "catalogue");
const isAnnouncements = computed(() => props.page === "announcements");
const isLocalisation = computed(() => props.page === "localisation");
const isLegal = computed(() => props.page === "legal");
const isCoupons = computed(() => props.page === "coupons");
const toast = ref("");
function flash(message) {
  toast.value = message;
  window.setTimeout(() => (toast.value = ""), 2200);
}
function duplicate(row) {
  const base = String(row.code || "coupon").replace(/-COPY$/, "");
  const copy = { ...row, id: base + "-COPY", code: base + "-COPY", uses: 0, status: "Draft" };
  saveRecord("coupons", null, copy);
  flash(copy.code + " created as a copy");
}
const isBilling = computed(() => props.page === "billing");
const billingKey = computed(() => {
  if (!isBilling.value) return null;
  if (tabLabel.value.startsWith("Subscription")) return "subscriptions";
  return null;
});

const tabLabel = computed(() => activeTab.value.label ?? "");
const rows = computed(() => {
  if (activeTab.value.key === "tree") return [];
  if (isTickets.value) return tickets;
  if (isWallets.value) {
    if (tabLabel.value.startsWith("Credit")) return rowsFor("packages");
    if (tabLabel.value.startsWith("Ledger")) return activeTab.value.rows;
    return rowsFor("wallets");
  }
  if (isWidgets.value) return rowsFor("widgets");
  if (isVehicles.value) return activeTab.value.rows ?? [];
  if (isFlags.value) return active.value === 0 ? rowsFor("flags") : activeTab.value.rows;
  if (isCatalogue.value) return rowsFor("services");
  if (isAnnouncements.value) return active.value === 0 ? rowsFor("announcements") : rowsFor("changelog");
  if (isLocalisation.value) return [rowsFor("currencies"), rowsFor("languages"), rowsFor("taxRules")][active.value] ?? [];
  if (isLegal.value) return active.value === 0 ? rowsFor("policies") : rowsFor("gdpr");
  if (isTx.value) return rowsFor("transactions");
  if (props.page === "leads") {
    if (tabLabel.value.startsWith("Onboarding")) return rowsFor("onboarding");
    if (tabLabel.value.startsWith("Complete")) return activeTab.value.rows;
    return rowsFor("leads");
  }
  if (isBilling.value && billingKey.value) return rowsFor(billingKey.value);
  if (managed.value) return rowsFor(props.page);
  if (isCoupons.value) return active.value === 0 ? rowsFor("coupons") : activeTab.value.rows;
  return activeTab.value.rows ?? [];
});

const tableActions = computed(() => {
  if (props.page === "dealers") return [{ icon: "eye", label: "View" }];
  if (isWallets.value && tabLabel.value.startsWith("Credit")) {
    return [
      { icon: "pencil", label: "Edit" },
      { icon: "copy", label: "Duplicate" },
      { icon: "trash", label: "Archive", tone: "danger" },
    ];
  }
  if (props.page === "leads" && tabLabel.value.startsWith("Complete")) return [{ icon: "eye", label: "View" }];
  return config.value.actions ?? [];
});

const primary = computed(() => {
  if (activeTab.value.key === "tree") return null;
  if (isVehicles.value && active.value === 0) return { label: "New vehicle", icon: "plus", to: "/vehicle-data/new" };
  if (isVehicles.value) return null;
  if (isFlags.value && active.value === 0) return { label: "New flag", icon: "plus", to: "/flags/new" };
  if (isCatalogue.value) return { label: "New service", icon: "plus", to: "/catalogue/services/new" };
  if (isAnnouncements.value) return active.value === 0
    ? { label: "New announcement", icon: "plus", to: "/announcements/new" }
    : { label: "New changelog entry", icon: "plus", to: "/announcements/changelog/new" };
  if (isLegal.value) return active.value === 0
    ? { label: "New version", icon: "plus", to: "/legal/policies/new" }
    : { label: "New request", icon: "plus", to: "/legal/gdpr/new" };
  if (isWidgets.value) return { label: "Issue widget key", icon: "key", to: "/widgets/new" };
  if (isWallets.value) {
    if (tabLabel.value.startsWith("Credit")) return { label: "New package", icon: "plus", to: "/catalogue/packages/new" };
    if (tabLabel.value.startsWith("Ledger")) return null;
    return { label: "Manual top-up", icon: "plus", to: "/wallets/sam-torquelab-uk?topup=1" };
  }
  if (isTickets.value) return { label: "New ticket", icon: "plus", to: "/tickets/new" };
  if (isTx.value) return { label: "Export CSV", icon: "download", action: "export" };
  if (props.page === "dealers") return null;
  if (props.page === "leads") {
    if (tabLabel.value.startsWith("Onboarding")) return { label: "New onboarding", icon: "plus", to: "/onboarding/new" };
    if (tabLabel.value.startsWith("Complete")) return null;
    return { label: "Add lead", icon: "plus", to: "/leads/new" };
  }
  if (isCoupons.value && active.value === 0) return { label: "New coupon", icon: "plus", to: "/coupons/new" };
  if (isBilling.value) {
    if (billingKey.value === "subscriptions") return { label: "New subscription", icon: "plus", to: "/billing/subscriptions/new" };
    return null;
  }
  if (managed.value && forms[props.page]) return { label: `New ${forms[props.page].title}`, icon: "plus", to: `/${props.page}/new` };
  return config.value.primary ?? null;
});

function exportCsv() {
  const list = rows.value ?? [];
  const cols = config.value.tabs[active.value].columns.map((col) => col.key);
  const head = cols.join(",");
  const body = list
    .map((row) => cols.map((key) => `"${String(row[key] ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([`${head}\n${body}`], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${props.page}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function onPrimary() {
  if (isTx.value) exportCsv();
}

function onAction({ row, action }) {
  const id = row.id || row.ref || row.no;
  if (isTx.value) {
    if (action.icon === "refresh") return saveRecord("transactions", id, { status: "Retrying" });
    if (action.icon === "download") return router.push({ path: `/transactions/${encodeURIComponent(id)}`, query: { print: "1" } });
    return router.push(`/transactions/${encodeURIComponent(id)}`);
  }
  if (isTickets.value) {
    if (action.icon === "eye") router.push(`/tickets/${id}`);
    else if (action.icon === "pencil") router.push(`/tickets/${id}/edit`);
    else if (action.icon === "trash") removeTicket(id);
    return;
  }
  if (isLegal.value) {
    const key = String(row.id);
    const store = active.value === 0 ? "policies" : "gdpr";
    const base = active.value === 0 ? "/legal/policies" : "/legal/gdpr";
    if (action.icon === "pencil") return router.push(`${base}/${key}/edit`);
    if (action.icon === "eye") return router.push(`${base}/${key}`);
    return router.push({ path: `${base}/${key}`, query: { download: "1" } });
  }
  if (isLocalisation.value) {
    const key = String(row.id);
    const store = ["currencies", "languages", "taxRules"][active.value];
    const slug = ["currency", "language", "tax"][active.value];
    if (action.icon === "pencil") return router.push(`/localisation/${slug}/${key}/edit`);
    if (action.icon === "download") return exportCsv();
    if (active.value === 0) {
      saveRecord("currencies", key, {
        rate: Number((Number(row.rate) * (1 + (Math.random() - 0.5) / 100)).toFixed(4)),
        updated: "just now",
      });
      flash(`${row.code} rate synced from the provider.`);
      return;
    }
    flash(active.value === 1 ? `${row.language} translation re-checked.` : `${row.country} tax rule validated.`);
    return;
  }
  if (isAnnouncements.value) {
    const key = String(row.id);
    const store = active.value === 0 ? "announcements" : "changelog";
    const base = active.value === 0 ? "/announcements" : "/announcements/changelog";
    if (action.icon === "pencil") return router.push(`${base}/${key}/edit`);
    if (action.icon === "eye") return router.push(`${base}/${key}`);
    saveRecord(store, key, { status: "Withdrawn" });
    flash(`${row.title} withdrawn.`);
    return;
  }
  if (isCatalogue.value) {
    const key = String(row.id);
    const store = active.value === 0 ? "services" : "packages";
    const name = active.value === 0 ? row.service : row.pack;
    if (action.icon === "pencil") return router.push(`/catalogue/${store}/${key}/edit`);
    if (action.icon === "copy") {
      const copy = { ...row, id: `${key} (copy ${Date.now().toString().slice(-4)})` };
      if (active.value === 0) { copy.service = `${name} (copy)`; copy.suppliers = 0; }
      else copy.pack = `${name} (copy)`;
      copy.status = "Review";
      saveRecord(store, null, copy);
      flash(`${name} duplicated as ${active.value === 0 ? copy.service : copy.pack}.`);
      return;
    }
    saveRecord(store, key, { status: "Archived" });
    flash(`${name} archived.`);
    return;
  }
  if (isFlags.value) {
    const key = String(row.id);
    if (action.icon === "trash") {
      removeRecord("flags", key);
      flash(`${row.flag} deleted.`);
      return;
    }
    if (action.icon === "pencil") return router.push(`/flags/${key}/edit`);
    return router.push(`/flags/${key}`);
  }
  if (isVehicles.value) {
    if (activeTab.value.key === "catalogue") {
      const makeId = String(row.make || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      if (action.icon === "trash") {
        const list = activeTab.value.rows;
        const index = list.findIndex((item) => item.make === row.make);
        if (index >= 0) list.splice(index, 1);
        flash(`${row.make} archived.`);
        return;
      }
      if (action.icon === "pencil") return router.push(`/vehicle-data/makes/${makeId}/edit`);
      return router.push({ path: "/vehicle-data", query: { tab: "tree", level: "models" } });
    }
    return;
  }
  if (isWidgets.value) {
    const key = String(row.id);
    if (action.icon === "copy") {
      const value = row.key && !String(row.key).includes("…") ? row.key : `wk_live_${key.slice(0, 4)}${Math.random().toString(36).slice(2, 8)}`;
      navigator.clipboard?.writeText(value).catch(() => {});
      flash(`${row.name} key copied: ${value}`);
      return;
    }
    if (action.icon === "trash") {
      removeRecord("widgets", key);
      flash(`${row.name} key revoked for ${row.supplier}.`);
      return;
    }
    return router.push(`/widgets/${key}/edit`);
  }
  if (isWallets.value && tabLabel.value.startsWith("Credit")) {
    const key = String(row.id);
    const name = row.pack;
    if (action.icon === "pencil") return router.push(`/catalogue/packages/${key}/edit`);
    if (action.icon === "copy") {
      const copy = { ...row, id: `${key} (copy ${Date.now().toString().slice(-4)})`, pack: `${name} (copy)`, status: "Review" };
      saveRecord("packages", null, copy);
      flash(`${name} duplicated as ${copy.pack}.`);
      return;
    }
    saveRecord("packages", key, { status: "Archived" });
    flash(`${name} archived.`);
    return;
  }
  if (isWallets.value) {
    const key = String(row.id);
    if (action.icon === "trash") {
      saveRecord("wallets", key, { balance: 0, status: "Empty" });
      flash(`${row.dealer} balance set to zero.`);
      return;
    }
    const flag = action.icon === "plus" ? "?topup=1" : "";
    return router.push(`/wallets/${key}${flag}`);
  }
  if (isBilling.value) {
    if (billingKey.value) {
      if (action.icon === "pencil") return router.push(`/billing/${billingKey.value}/${encodeURIComponent(row.id)}/edit`);
      if (action.icon === "refresh") {
        saveRecord(billingKey.value, row.id, { status: "Retrying" });
        flash(`${row.supplier} payment queued for retry.`);
        return;
      }
      return router.push(`/billing/${billingKey.value}/${encodeURIComponent(row.id)}/edit`);
    }
    if (action.icon === "refresh") {
      flash(`${row.supplier} payment queued for retry.`);
      return;
    }
    return;
  }
  if (isCoupons.value) {
    const code = row.id || row.code;
    if (action.icon === "copy") return duplicate(row);
    if (action.icon === "trash") {
      removeRecord("coupons", code);
      flash(code + " removed");
      return;
    }
    return router.push("/coupons/" + encodeURIComponent(code) + "/edit");
  }
  if (props.page === "leads") {
    if (tabLabel.value.startsWith("Complete")) {
      flash(`${row.supplier} has already launched.`);
      return;
    }
    if (tabLabel.value.startsWith("Onboarding")) {
      if (action.icon === "trash") return removeRecord("onboarding", id);
      if (action.icon === "pencil" || action.icon === "eye") return router.push(`/onboarding/${id}/edit`);
      return;
    }
    if (action.icon === "trash") return removeRecord("leads", id);
    return router.push(`/leads/${id}/edit`);
  }
  if (props.page === "dealers") return router.push(`/dealers/${encodeURIComponent(id)}`);
  if (props.page === "support" && action.icon === "trash") {
    const list = activeTab.value.rows ?? [];
    const index = list.indexOf(row);
    if (index >= 0) list.splice(index, 1);
    flash("Closed.");
    return;
  }
  if (!managed.value) return;
  if (props.page === "invoices") {
    if (action.icon === "trash") return removeRecord("invoices", id);
    if (action.icon === "pencil") return router.push(`/invoices/${id}/edit`);
    if (action.icon === "refresh") return saveRecord("invoices", id, { status: "Paid" });
    return router.push(`/invoices/${id}`);
  }
  if (action.tone === "danger") removeRecord(props.page, id);
  else router.push(`/${props.page}/${id}/edit`);
}


watch(() => [props.page, route.query.tab], () => {
  active.value = indexFor(route.query.tab);
}, { immediate: true });
</script>

<template>
  <div class="space-y-3">
    <div v-if="config.tabs.length > 1" class="flex flex-wrap gap-1 border-b border-white/10">
      <button
        v-for="(tab, index) in config.tabs"
        :key="tab.label"
        type="button"
        class="-mb-px border-b-2 px-3 py-2 text-sm font-semibold"
        :class="index === active ? 'border-white text-white' : 'border-transparent text-slate-400 hover:text-white'"
        @click="selectTab(index)"
      >
        {{ tab.label }}
        <span v-if="tab.rows?.length" class="ml-1 rounded bg-white/10 px-1.5 text-xs text-slate-300">{{ tab.rows.length }}</span>
      </button>
    </div>

    <VehicleTree v-if="activeTab.key === 'tree'" embedded />
    <DataTable
      v-else
      :columns="activeTab.columns"
      :rows="rows"
      :actions="tableActions"
      :primary="primary"
      @action="onAction"
      @primary="onPrimary"
    />

    <div
      v-if="toast"
      class="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-[#343a40] px-4 py-2 text-sm text-white shadow-lg"
    >
      {{ toast }}
    </div>
  </div>
</template>
