<template>
  <img v-if="imageUrl" :src="imageUrl" :alt="roomName" class="aspect-video w-full rounded-md object-cover" />
  <RoomImagePlaceholder v-else :room-name="roomName" />
</template>

<script setup lang="ts">
import { computed } from 'vue'

import RoomImagePlaceholder from './RoomImagePlaceholder.vue'

const props = defineProps<{ roomName: string; image?: string }>()

const images = import.meta.glob('@/assets/images/rooms/*.{jpg,png}', { eager: true, query: '?url', import: 'default' })

const imageUrl = computed(() => {
  if (!props.image) return undefined
  return images[`/src/assets/images/rooms/${props.image.split('/').pop()}`] as string | undefined
})
</script>
