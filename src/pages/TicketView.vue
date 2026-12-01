<script setup>
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "../components/Icon.vue";
import { addReply, findTicket, removeTicket, updateTicket } from "../store.js";

const route = useRoute();
const router = useRouter();

const ticket = computed(() => findTicket(route.params.id));
const reply = ref("");

function send() {
  if (!reply.value.trim() || !ticket.value) return;
  addReply(ticket.value.id, reply.value.trim());
  reply.value = "";
}

function setStatus(status) {
  if (ticket.value) updateTicket(ticket.value.id, { status });
}

function destroy() {
  if (!ticket.value) return;
  removeTicket(ticket.value.id);
  router.push("/tickets");
}

const tone = {
  Open: "pill-amber",
  Waiting: "pill-amber",
  Resolved: "pill-green",
  Closed: "pill-grey",
};

const priorityTone = {
  High: "pill-red",
  Urgent: "pill-red",
  Normal: "pill-amber",
  Low: "pill-grey",
};
</script>

<template>
  <div
    v-if="ticket"
    class="space-y-3"
  >
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p class="text-xs uppercase tracking-wide text-slate-500">
          {{ ticket.ref }} · {{ ticket.supplier }}
        </p>
        <h1 class="text-xl font-semibold text-slate-800">
          {{ ticket.subject }}
        </h1>
        <div class="mt-1 flex flex-wrap items-center gap-2 text-sm">
          <span :class="['pill', tone[ticket.status] || 'pill-grey']">{{ ticket.status }}</span>
          <span :class="['pill', priorityTone[ticket.priority] || 'pill-grey']">{{ ticket.priority }}</span>
          <span class="text-slate-500">{{ ticket.category }} · assigned to {{ ticket.assignee }}</span>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <RouterLink
          :to="`/tickets/${ticket.id}/edit`"
          class="btn btn-light"
        >
          <Icon
            name="pencil"
            :size="16"
          />
          Edit
        </RouterLink>
        <button
          v-if="ticket.status !== 'Resolved'"
          type="button"
          class="btn btn-light"
          @click="setStatus('Resolved')"
        >
          <Icon
            name="check"
            :size="16"
          />
          Mark resolved
        </button>
        <button
          type="button"
          class="btn btn-danger"
          @click="destroy"
        >
          <Icon
            name="trash"
            :size="16"
          />
          Delete
        </button>
      </div>
    </div>

    <div class="grid gap-3 lg:grid-cols-3">
      <div class="card lg:col-span-2">
        <div class="card-header">
          <span class="font-semibold">Conversation</span>
          <span class="text-xs text-slate-500">{{ ticket.messages.length }} messages</span>
        </div>
        <ol class="divide-y divide-black/5">
          <li
            v-for="(message, index) in ticket.messages"
            :key="index"
            class="flex gap-3 p-4"
          >
            <span
              class="grid h-9 w-9 flex-none place-items-center rounded-full text-xs font-semibold"
              :class="message.role === 'staff' ? 'bg-brand/10 text-brand' : 'bg-slate-100 text-slate-600'"
            >{{ message.from.slice(0, 2).toUpperCase() }}</span>
            <div class="min-w-0">
              <p class="text-sm font-semibold text-slate-800">
                {{ message.from }}
                <span class="ml-2 text-xs font-normal text-slate-500">{{ message.role === "staff" ? "TunersCloud" : "Supplier" }} · {{ message.at }}</span>
              </p>
              <p class="mt-1 whitespace-pre-line text-sm text-slate-600">{{ message.body }}</p>
            </div>
          </li>
        </ol>
        <div class="border-t border-black/10 p-4">
          <textarea
            v-model="reply"
            class="input h-24"
            placeholder="Reply to the supplier…"
          />
          <div class="mt-2 flex items-center justify-between">
            <p class="text-xs text-slate-500">Replying moves the ticket to Waiting.</p>
            <button
              type="button"
              class="btn btn-brand"
              :disabled="!reply.trim()"
              @click="send"
            >
              <Icon
                name="mail"
                :size="16"
              />
              Send reply
            </button>
          </div>
        </div>
      </div>

      <div class="card self-start">
        <div class="card-header">
          <span class="font-semibold">Details</span>
        </div>
        <dl class="divide-y divide-black/5 text-sm">
          <div class="flex justify-between gap-3 px-4 py-2">
            <dt class="text-slate-500">Requester</dt>
            <dd class="text-slate-800">{{ ticket.requester }}</dd>
          </div>
          <div class="flex justify-between gap-3 px-4 py-2">
            <dt class="text-slate-500">Supplier</dt>
            <dd class="text-slate-800">{{ ticket.supplier }}</dd>
          </div>
          <div class="flex justify-between gap-3 px-4 py-2">
            <dt class="text-slate-500">Category</dt>
            <dd class="text-slate-800">{{ ticket.category }}</dd>
          </div>
          <div class="flex justify-between gap-3 px-4 py-2">
            <dt class="text-slate-500">Assignee</dt>
            <dd class="text-slate-800">{{ ticket.assignee }}</dd>
          </div>
          <div class="flex justify-between gap-3 px-4 py-2">
            <dt class="text-slate-500">Updated</dt>
            <dd class="text-slate-800">{{ ticket.updated }}</dd>
          </div>
        </dl>
        <div class="border-t border-black/10 p-4">
          <p class="label">Change status</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="status in ['Open', 'Waiting', 'Resolved', 'Closed']"
              :key="status"
              type="button"
              class="btn btn-light btn-sm"
              :class="{ 'ring-1 ring-brand/40': ticket.status === status }"
              @click="setStatus(status)"
            >
              {{ status }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div
    v-else
    class="card p-6 text-center"
  >
    <p class="text-sm text-slate-600">That ticket no longer exists.</p>
    <RouterLink
      to="/tickets"
      class="btn btn-brand mt-3 inline-flex"
    >
      Back to tickets
    </RouterLink>
  </div>
</template>
