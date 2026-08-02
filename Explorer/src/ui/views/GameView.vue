<template></template>

<script setup lang="ts">
import { computed } from 'vue'

import type { Doof } from '@/engine/types/doof'
import doofFixture from '@/assets/fixtures/tiny.doof.json'

const doof = doofFixture as Doof
const firstRoom = computed(() => doof.rooms[0])
</script>
