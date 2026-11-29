import { useMatch } from 'react-router-dom'
import { getGame } from '../config'

// URL(/posts/:game/...)에서 현재 게임 설정을 꺼낸다. 게임 경로가 아니면 null
export function useCurrentGame() {
  const match = useMatch('/posts/:game/*')
  return match ? (getGame(match.params.game) ?? null) : null
}
