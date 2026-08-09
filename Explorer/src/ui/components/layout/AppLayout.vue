<template>
  <div class="flex h-screen w-screen flex-col overflow-hidden">
    <header v-if="$slots.header">
      <slot name="header" />
    </header>

    <div class="flex min-h-0 flex-1">
      <aside v-if="$slots.left" class="border-default shrink-0 overflow-y-auto border-r" :style="{ width: leftWidth }">
        <slot name="left" />
      </aside>

      <div role="main" class="flex min-h-0 min-w-0 flex-1 p-4">
        <slot />
      </div>

      <aside
        v-if="$slots.right"
        class="border-default shrink-0 overflow-y-auto border-l"
        :style="{ width: rightWidth }"
      >
        <slot name="right" />
      </aside>
    </div>

    <footer v-if="$slots.footer">
      <slot name="footer" />
    </footer>
  </div>
</template>

<script setup lang="ts">
defineProps({
  leftWidth: { type: String, default: '16rem' },
  rightWidth: { type: String, default: '16rem' },
})
</script>
