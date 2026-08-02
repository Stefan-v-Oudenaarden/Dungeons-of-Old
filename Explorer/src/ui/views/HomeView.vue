<template>
  <main class="mx-auto flex max-w-3xl flex-col gap-8 p-6">
    <header class="flex flex-col gap-4">
      <h1 class="doof-display text-3xl">Dungeons of Old</h1>
      <p>
        A web reimplementation of the classic text adventures: Colossal Cave Adventure and the Zork trilogy. Updated
        interfaces and presentation, public domain art, a little music.
      </p>
    </header>

    <section class="flex flex-col gap-4">
      <UCard :ui="{ header: 'doof-mono bg-paper-dark text-ink-dark text-sm', body: 'bg-muted' }">
        <template #header>Sandbox Adventure</template>
        <p class="doof-reading-literata">A work-in-progress space for trying out the engine as it grows.</p>
        <UButton class="mt-2" color="success" :to="{ name: 'play' }">Play</UButton>
      </UCard>

      <UCard :ui="{ header: 'doof-mono bg-paper-dark text-ink-dark text-sm', body: 'bg-muted' }">
        <template #header>Colossal Cave Adventure</template>
        <p class="doof-reading-literata">The original 1976 cave exploration adventure.</p>
        <UButton class="mt-2" color="neutral" disabled>Can't go that way</UButton>
      </UCard>
    </section>

    <section class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <UCard
        v-for="game in zorkGames"
        :key="game.title"
        class="flex h-full flex-col"
        :ui="{ header: 'doof-mono bg-paper-dark text-ink-dark text-sm', body: 'bg-muted flex-1 flex flex-col gap-4' }"
      >
        <template #header>{{ game.title }}</template>
        <p class="doof-reading-literata">{{ game.description }}</p>
        <UButton class="mt-auto" color="neutral" disabled>{{ game.comingSoonText }}</UButton>
      </UCard>
    </section>
  </main>
</template>

<script setup lang="ts">
const zorkGames = [
  { title: 'Zork I', description: 'The Great Underground Empire.', comingSoonText: 'Eaten by a grue' },
  { title: 'Zork II', description: 'The Wizard of Frobozz.', comingSoonText: 'Spell not ready' },
  { title: 'Zork III', description: 'The Dungeon Master.', comingSoonText: 'Patience, mortal' },
]
</script>
