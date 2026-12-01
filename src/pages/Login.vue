<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const base = import.meta.env.BASE_URL;
const email = ref("");
const password = ref("");

function signIn() {
  router.push("/dashboard");
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-canvas px-4 text-slate-200">
    <form class="card w-full max-w-sm" @submit.prevent="signIn">
      <div class="card-body space-y-4">
        <img :src="`${base}brand/logo-on-dark-white.png`" alt="TunersCloud" class="h-8 w-auto">
        <label class="block">
          <span class="label">Email</span>
          <input v-model="email" class="input" type="email" placeholder="rony@tunerscloud.com" autocomplete="username" required>
        </label>
        <label class="block">
          <span class="label">Password</span>
          <input v-model="password" class="input" type="password" placeholder="Enter your password" autocomplete="current-password" required>
        </label>
        <button class="btn btn-brand w-full justify-center" type="submit">Sign in</button>
      </div>
    </form>
  </div>
</template>
