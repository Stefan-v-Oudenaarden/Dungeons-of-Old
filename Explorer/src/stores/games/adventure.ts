/**
 * Convention for this directory: one store per game, id `game:<slug>`.
 * Future siblings are `zork1.ts` (`game:zork1`), `zork2.ts`, `zork3.ts`.
 */
import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useAdventureStore = defineStore('game:adventure', () => {
  const currentRoomId = ref('START')
  const turn = ref(0)

  return { currentRoomId, turn }
})
