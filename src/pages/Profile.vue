<script setup>
const profile = {
  name: "Rony Mia",
  email: "rony@tunerscloud.com",
  role: "Owner",
  twofa: "On",
};
</script>

<template>
  <div class="card max-w-lg">
    <div class="card-header"><h2 class="card-title">Profile</h2></div>
    <dl class="card-body grid gap-3 text-sm sm:grid-cols-2">
      <div>
        <dt class="text-xs uppercase tracking-wide text-slate-400">Name</dt>
        <dd class="mt-1 text-white">{{ profile.name }}</dd>
      </div>
      <div>
        <dt class="text-xs uppercase tracking-wide text-slate-400">Email</dt>
        <dd class="mt-1 text-white">{{ profile.email }}</dd>
      </div>
      <div>
        <dt class="text-xs uppercase tracking-wide text-slate-400">Role</dt>
        <dd class="mt-1"><span class="pill pill-orange">{{ profile.role }}</span></dd>
      </div>
      <div>
        <dt class="text-xs uppercase tracking-wide text-slate-400">2FA</dt>
        <dd class="mt-1"><span class="pill pill-green">{{ profile.twofa }}</span></dd>
      </div>
    </dl>
  </div>
</template>
