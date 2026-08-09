import type { Doof, Room } from './types/doof'
import type { AvailableDirection, GameMessage } from './types/GameMessages'

const markRoomVisited = (room: Room) => {
  if (!room.tags) {
    room.tags = []
  }
  if (!room.tags.includes('visited')) {
    room.tags.push('visited')
  }
}

const getDescription = (room: Room): string => {
  const visited = room.tags?.includes('visited')
  if (!visited && room.descriptions.firstTimeDescription) {
    return room.descriptions.firstTimeDescription
  }
  return room.descriptions.description
}

const getName = (room: Room): string => {
  return room.name
}

export type Game = ReturnType<typeof createGame>

let gameInstance: Game | undefined

export const getGame = (doof: Doof): Game => {
  if (!gameInstance) {
    gameInstance = createGame(doof)
  }
  return gameInstance
}

export const createGame = (doof: Doof) => {
  const startRoom = doof.rooms[0]
  if (!startRoom) throw new Error('doof has no rooms')
  let currentRoom: Room = startRoom

  return {
    startGame(): GameMessage[] {
      const messages: GameMessage[] = []

      if (!doof.meta || !doof.meta.introText) {
        messages.push({
          kind: 'SystemMessage',
          message: 'Doof file missing meta section or Introtext.',
        })
        return messages
      }

      messages.push({
        kind: 'SystemMessage',
        message: doof.meta?.introText,
      })

      messages.push({
        kind: 'GameActionResponse',
        descriptions: [getName(currentRoom), getDescription(currentRoom)],
        directions: currentRoom.connections?.map((c) => {
          var direction: AvailableDirection = {
            direction: c.name,
            target: c.destination,
            targetdisplay: c.destination ? doof.rooms.find((r) => r.id === c.destination)?.name : undefined,
          }
          return direction
        }),
        roomId: currentRoom.id,
      })

      markRoomVisited(currentRoom)

      return messages
    },

    navigateTo(direction: string): GameMessage[] {
      const messages: GameMessage[] = []

      messages.push({
        kind: 'GameAction',
        message: `Go ${direction}`,
      })

      let destination = currentRoom.connections?.find((r) => r.name === direction)

      if (!destination) {
        messages.push({
          kind: 'SystemMessage',
          message: `It seems something went wrong ${direction} is not availble in ${currentRoom.name}`,
        })
        return messages
      }

      if (!destination.destination) {
        messages.push({
          kind: 'GameActionResponse',
          descriptions: destination.result ? [destination.result] : [],
          directions: undefined,
        })

        messages.push({
          kind: 'GameActionResponse',
          descriptions: [getName(currentRoom), getDescription(currentRoom)],
          directions: currentRoom.connections?.map((c) => {
            var direction: AvailableDirection = {
              direction: c.name,
              target: c.destination,
              targetdisplay: c.destination ? doof.rooms.find((r) => r.id === c.destination)?.name : undefined,
            }
            return direction
          }),
          roomId: currentRoom.id,
        })
        markRoomVisited(currentRoom)

        return messages
      }

      const nextRoom = doof.rooms.find((r) => r.id === destination.destination)
      if (!nextRoom) {
        messages.push({
          kind: 'SystemMessage',
          message: `It seems something went wrong: room ${destination.destination} does not exist`,
        })
        return messages
      }

      currentRoom = nextRoom

      messages.push({
        kind: 'GameActionResponse',
        descriptions: [getName(currentRoom), getDescription(currentRoom)],
        directions: currentRoom.connections?.map((c) => {
          var direction: AvailableDirection = {
            direction: c.name,
            target: c.destination,
            targetdisplay: c.destination ? doof.rooms.find((r) => r.id === c.destination)?.name : undefined,
          }
          return direction
        }),
        roomId: currentRoom.id,
      })
      markRoomVisited(currentRoom)

      return messages
    },
  }
}
