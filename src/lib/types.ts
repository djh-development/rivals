export interface Hero {
  id: number
  name: string
  alias?: string
  real_name?: string
  role: string
  imageUrl?: string
  hero_icon?: string
  attack_type?: string[]
  difficulty?: number
  lore?: string
  team_up_key?: string
}

export interface Ability {
  ability_name: string
  description: string
  icon?: string
  type?: string
}

export interface HeroDetail extends Hero {
  abilities?: Ability[]
}

export interface PlayerData {
  uid: string
  name?: string
  player_name?: string
  icon?: string
  player_icon?: string
  level?: number
  rank?: string
  rank_image?: string
  wins?: number
  matches?: number
}
