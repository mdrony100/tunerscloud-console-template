<script setup>
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { addTicket, findTicket, staff, suppliers, updateTicket } from "../store.js";

const route = useRoute();
const router = useRouter();

const editing = computed(() => Boolean(route.params.id));
const existing = computed(() => (editing.value ? findTicket(route.params.id) : null));

const form = ref({
  supplier: existing.value?.supplier ?? suppliers[0],
  subject: existing.value?.subject ?? "",
  priority: existing.value?.priority ?? "Normal",
  category: existing.value?.category ?? "Billing",
  assignee: existing.value?.assignee ?? staff[0],
  status: existing.value?.status ?? "Open",
  body: "",
});

const errors = ref({});
const saved = ref(false);

function save() {
  errors.value = {};
  if (!form.value.subject.trim()) errors.value.subject = "Give the ticket a subject.";
  if (!form.value.body.trim() && !editing.value) errors.value.body = "Add the first message so the supplier has context.";
  if (Object.keys(errors.value).length) return;

  if (editing.value) {
    updateTicket(route.params.id, {
      supplier: form.value.supplier,
      subject: form.value.subject,
      priority: form.value.priority,
      category: form.value.category,
      assignee: form.value.assignee,
      status: form.value.status,
    });
    router.push(`/tickets/${route.params.id}`);
    return;
  }

  const ticket = addTicket(form.value);
  saved.value = true;
  router.push(`/tickets/${ticket.id}`);
}

const priorities = ["Low", "Normal", "High", "Urgent"];
const categories = ["Billing", "Widgets", "Jobs", "Domains", "Account"];
const statuses = ["Open", "Waiting", "Resolved", "Closed"];
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-slate-800">
          {{ editing ? `Edit ${route.params.id}` : "New ticket" }}
        </h1>
        <p class="text-sm text-slate-500">
          {{ editing ? "Change the routing details, the supplier still sees the same thread." : "Log a ticket on behalf of a supplier and route it to the right person." }}
        </p>
      </div>
      <RouterLink
        to="/tickets"
        class="btn btn-light"
      >
        <Icon
          name="chevron"
          :size="16"
        />
        Back to tickets
      </RouterLink>
    </div>

    <form
      class="grid gap-3 lg:grid-cols-3"
      @submit.prevent="save"
    >
      <div class="card lg:col-span-2">
        <div class="card-header">
          <span class="font-semibold">Ticket details</span>
        </div>
        <div class="space-y-3 p-4">
          <label class="block">
            <span class="label">Subject</span>
            <input
              v-model="form.subject"
              class="input"
              placeholder="Widget key rejected on new domain"
            >
            <span
              v-if="errors.subject"
              class="mt-1 block text-xs text-red-600"
            >{{ errors.subject }}</span>
          </label>

          <label
            v-if="!editing"
            class="block"
          >
            <span class="label">First message</span>
            <textarea
              v-model="form.body"
              class="input h-28"
              placeholder="What did the supplier report?"
            />
            <span
              v-if="errors.body"
              class="mt-1 block text-xs text-red-600"
            >{{ errors.body }}</span>
          </label>

          <div class="grid gap-3 sm:grid-cols-2">
            <label class="block">
              <span class="label">Supplier</span>
              <select
                v-model="form.supplier"
                class="input"
              >
                <option
                  v-for="supplier in suppliers"
                  :key="supplier"
                  :value="supplier"
                >{{ supplier }}</option>
              </select>
            </label>
            <label class="block">
              <span class="label">Category</span>
              <select
                v-model="form.category"
                class="input"
              >
                <option
                  v-for="category in categories"
                  :key="category"
                  :value="category"
                >{{ category }}</option>
              </select>
            </label>
            <label class="block">
              <span class="label">Priority</span>
              <select
                v-model="form.priority"
                class="input"
              >
                <option
                  v-for="priority in priorities"
                  :key="priority"
                  :value="priority"
                >{{ priority }}</option>
              </select>
            </label>
            <label class="block">
              <span class="label">Assign to</span>
              <select
                v-model="form.assignee"
                class="input"
              >
                <option
                  v-for="person in staff"
                  :key="person"
                  :value="person"
                >{{ person }}</option>
              </select>
            </label>
          </div>
        </div>
        <div class="flex items-center justify-end gap-2 border-t border-black/10 px-4 py-3">
          <RouterLink
            to="/tickets"
            class="btn btn-light"
          >
            Cancel
          </RouterLink>
          <button
            type="submit"
            class="btn btn-brand"
          >
            <Icon
              name="check"
              :size="16"
            />
            {{ editing ? "Save changes" : "Create ticket" }}
          </button>
        </div>
      </div>

      <div class="card self-start">
        <div class="card-header">
          <span class="font-semibold">Status</span>
        </div>
        <div class="space-y-3 p-4">
          <label class="block">
            <span class="label">Status</span>
            <select
              v-model="form.status"
              class="input"
              :disabled="!editing"
            >
              <option
                v-for="status in statuses"
                :key="status"
                :value="status"
              >{{ status }}</option>
            </select>
            <span
              v-if="!editing"
              class="mt-1 block text-xs text-slate-500"
            >New tickets start as Open.</span>
          </label>
          <p class="text-xs text-slate-500">
            The supplier gets an email on every reply and status change. SLA is 4 working hours for High and Urgent.
          </p>
        </div>
      </div>
    </form>
  </div>
</template>
