<template>
  <div class="border-l-4 border-(--ui-text-muted) pl-3">
    <p v-for="description in entry.descriptions" class="text-muted">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { GameActionResponse } from '@/engine/types/GameMessages'

defineProps<{ entry: GameActionResponse }>()
</script>
