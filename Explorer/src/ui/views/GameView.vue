<template>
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
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'

import tinyDoof from '@/assets/fixtures/tiny.doof.json'
import { createGame } from '@/engine/index'
import type { Doof } from '@/engine/types/doof'
import type { GameMessage } from '@/engine/types/GameMessages'

const MAX_LOG = 30

const GameMessageLog = ref<GameMessage[]>([])

const doof = tinyDoof as Doof
const game = createGame(doof)

onMounted(() => {
  initializeGame()
})

const lastGameActionResponse = computed(() => {
  return GameMessageLog.value.filter((a) => a.kind === 'GameActionResponse').at(-1)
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
