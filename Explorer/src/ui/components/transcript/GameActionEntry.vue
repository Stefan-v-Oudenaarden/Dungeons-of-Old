<template>
  <p class="border-l-4 border-success pl-3">{{ entry.message }}</p>
</template>

<script setup lang="ts">
import type { GameAction } from '@/engine/types/GameMessages'

defineProps<{ entry: GameAction }>()
</script>
