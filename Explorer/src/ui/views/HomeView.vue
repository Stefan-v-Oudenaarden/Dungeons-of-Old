<script setup lang="ts">
import { computed } from 'vue'

import type { Doof } from '@/engine/types/doof'
import doofFixture from '@/assets/fixtures/tiny.doof.json'

const doof = doofFixture as Doof
const firstRoom = computed(() => doof.rooms[0])
</script>

<template>
  <main class="mx-auto flex max-w-xl flex-col gap-4 p-6">
    <header>
      <h1 class="doof-display text-3xl">Welcome to Dungeons of Old</h1>
      <p class="text-sm opacity-70">Project test page please ignore.</p>
    </header>

    <UCard>
      <template #header>UI library : Nuxt UI v4</template>
      <p>This card, and the button below, are rendered by <code class="doof-mono">@nuxt/ui</code>.</p>
      <UButton class="mt-2">It works</UButton>
    </UCard>

    <UCard>
      <template #header>DOOF: {{ doof.rooms.length }} room(s) loaded</template>
      <p>
        First room: <span class="doof-mono">{{ firstRoom?.name }}</span>
      </p>
    </UCard>
  </main>
</template>
