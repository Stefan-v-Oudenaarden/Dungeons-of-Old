<template>
  <p class="border-l-4 border-info pl-3 font-doof-mono">{{ entry.message }}</p>
</template>

<script setup lang="ts">
import type { SystemMessage } from '@/engine/types/GameMessages'

defineProps<{ entry: SystemMessage }>()
</script>
