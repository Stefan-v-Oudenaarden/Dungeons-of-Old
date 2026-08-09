<template>
  <div class="flex aspect-video w-full flex-col items-center justify-center gap-2 border-2 border-dashed border-black bg-neutral-100 text-center">
    <UIcon name="i-lucide-image-off" class="size-8 text-neutral-400" />
    <p class="text-xs text-neutral-400">No image available for</p>
    <p class="doof-mono text-sm text-neutral-500">{{ roomName }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ roomName: string }>()
</script>
