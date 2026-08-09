/** `Domain/Condition.cs` */
export interface Threshold {
  atLeast?: number
  atMost?: number
}

/** `Domain/Condition.cs`*/
export interface Condition {
  flag?: string
  open?: string
  state?: [string, string]
  carrying?: string
  present?: string
  chance?: number
  carryingNothing?: boolean
  has?: [string, string]
  in?: [string, string]
  score?: Threshold
  turn?: Threshold
  visited?: string

  not?: Condition
  all?: Condition[]
  any?: Condition[]
}

/** `Domain/Descriptions.cs` */
export interface DescriptionRule {
  when?: Condition
  text: string
}

/** `Domain/Descriptions.cs` */
export interface Descriptions {
  description: string
  firstTimeDescription?: string
  longDescription?: string
  groundDescription?: string
  conditionalDescriptions?: DescriptionRule[]
}

/**
 * `Domain/Connection.cs`
 */
export interface Connection {
  name: string
  destination?: string
  /** message shown instead of moving */
  result?: string
  condition?: Condition
  conditionFailure?: string
}

/** Not part of the original DOOF schema — presentation assets layered on top, not extractor output. */
export interface EnrichedData {
  image?: string
  music?: string
}

/** `Domain/Room.cs` */
export interface Room {
  id: string
  name: string
  descriptions: Descriptions
  enriched?: EnrichedData
  flags?: Record<string, boolean>
  tags?: string[]
  scenery?: string[]
  objects?: string[]
  connections?: Connection[]
  score?: Record<string, number>
  state?: string
  states?: string[]
}

/** `Doof.cs` **/
export interface Doof {
  meta?: { introText?: string }
  rooms: Room[]
}
