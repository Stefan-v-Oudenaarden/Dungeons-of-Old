export interface GameActionResponse {
  kind: 'GameActionResponse'
  descriptions: string[]
  directions: AvailableDirection[] | undefined
  roomId?: string
}

export interface AvailableDirection {
  direction: string
  target: string | undefined
  targetdisplay: string | undefined
}

export interface GameAction {
  kind: 'GameAction'
  message: string
}

export interface SystemMessage {
  kind: 'SystemMessage'
  message: string
}

export type GameMessage = GameActionResponse | GameAction | SystemMessage
