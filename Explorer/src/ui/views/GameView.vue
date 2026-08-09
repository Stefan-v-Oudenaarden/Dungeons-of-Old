<template>
  <AppLayout left-width="30%" right-width="20%">
    <template #left>
      <div class="p-4">
        <RoomImage :room-name="currentRoom?.name ?? ''" :image="currentRoom?.enriched?.image" />
      </div>
    </template>

    <GameActionLog>
      <template v-for="(logEntry, index) in GameMessageLog" :key="index">
        <template v-if="logEntry.kind === 'GameActionResponse'">
          <LastGameActionResponseEntry
            v-if="logEntry === lastGameActionResponse"
            :entry="logEntry"
            @navigate="handleNavigate"
          />
          <GameActionResponseEntry v-else :entry="logEntry" />
        </template>

        <GameActionEntry v-else-if="logEntry.kind === 'GameAction'" :entry="logEntry" />
        <SystemMessageEntry v-else :entry="logEntry" />
      </template>
    </GameActionLog>

    <!-- <template #right>
      <div class="text-muted p-4 text-sm"></div>
    </template> -->
  </AppLayout>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'

import tinyDoof from '@/assets/fixtures/tiny.doof.json'
import { getGame } from '@/engine/index'
import type { Doof } from '@/engine/types/doof'
import type { GameMessage } from '@/engine/types/GameMessages'
import AppLayout from '@/ui/components/layout/AppLayout.vue'
import RoomImage from '@/ui/components/room/RoomImage.vue'

const MAX_LOG = 50

const GameMessageLog = ref<GameMessage[]>([])

const doof = tinyDoof as Doof
const game = getGame(doof)

onMounted(() => {
  initializeGame()
})

const lastGameActionResponse = computed(() => {
  return GameMessageLog.value.filter((a) => a.kind === 'GameActionResponse').at(-1)
})

const currentRoom = computed(() => {
  return doof.rooms.find((r) => r.id === lastGameActionResponse.value?.roomId)
})

const initializeGame = () => {
  pushGameMessages(game.startGame())
}

function handleNavigate(direction: string) {
  pushGameMessages(game.navigateTo(direction))
}

function pushGameMessages(messages: GameMessage[]) {
  GameMessageLog.value.push(...messages)
  if (GameMessageLog.value.length > MAX_LOG) GameMessageLog.value.splice(0, GameMessageLog.value.length - MAX_LOG)
}
</script>
