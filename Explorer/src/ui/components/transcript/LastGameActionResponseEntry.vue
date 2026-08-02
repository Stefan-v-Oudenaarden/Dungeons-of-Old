<template>
  <div class="border-primary border-l-4 pl-3">
    <div>
      <p v-for="description in entry.descriptions" class="text-muted">
        {{ description }}
      </p>
    </div>

    <div class="mt-2 flex gap-2">
      <UButton v-for="direction in entry.directions" @click="emit('navigate', direction.direction)">{{
        direction.direction
      }}</UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GameActionResponse } from '@/engine/types/GameMessages'

defineProps<{ entry: GameActionResponse }>()

const emit = defineEmits<{ navigate: [direction: string] }>()
</script>
