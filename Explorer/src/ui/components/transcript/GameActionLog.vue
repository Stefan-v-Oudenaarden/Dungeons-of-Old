<template>
  <StickToBottom class="thin-scrollbar box-border h-full w-full overflow-hidden rounded-md border border-black bg-white">
    <div class="flex flex-col gap-2 p-4">
      <slot />
    </div>
  </StickToBottom>
</template>

<script setup lang="ts">
import { StickToBottom } from 'vue-stick-to-bottom'
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins' as *;

:deep(.thin-scrollbar > div > div) {
  @include thin-scrollbar;
}
</style>
