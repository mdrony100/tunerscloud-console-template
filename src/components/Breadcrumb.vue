<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import nav from "../nav.js";

const route = useRoute();

const crumbs = computed(() => {
  const title = route.meta.title || "Dashboard";
  const path = route.path;
  if (path === "/dashboard" || path === "/") return [{ label: "Home" }];

  let match = null;
  for (const group of nav) {
    for (const item of group.items) {
      if (path === item.to || path.startsWith(`${item.to}/`)) {
        if (!match || item.to.length > match.to.length) match = item;
      }
    }
  }

  const items = [{ label: "Home", to: "/dashboard" }];
  if (match) items.push({ label: match.label, to: path === match.to ? undefined : match.to });
  if (!match || match.label !== title) items.push({ label: title });
  return items;
});
</script>

<template>
  <nav class="mb-1 flex flex-wrap items-center gap-1 text-xs text-slate-400" aria-label="Breadcrumb">
    <template v-for="(crumb, index) in crumbs" :key="`${crumb.label}-${index}`">
      <span v-if="index" aria-hidden="true" class="text-slate-300">/</span>
      <RouterLink v-if="crumb.to" :to="crumb.to" class="hover:text-white">{{ crumb.label }}</RouterLink>
      <span v-else class="text-slate-300">{{ crumb.label }}</span>
    </template>
  </nav>
</template>
