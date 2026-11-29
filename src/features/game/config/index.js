import { overwatch } from './overwatch'
import { lol } from './lol'
import { valorant } from './valorant'

// 새 게임 추가 시: 설정 파일 하나 만들고 여기에 등록
export const GAMES = [overwatch, lol, valorant]
export const DEFAULT_GAME_ID = overwatch.id

export const getGame = (id) => GAMES.find((g) => g.id === id)

export const getMode = (game, modeId) => game.modes.find((m) => m.id === modeId)
