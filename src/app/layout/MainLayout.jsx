import { Outlet } from 'react-router-dom'
import { useCurrentGame } from '@/features/game/hooks/useCurrentGame'
import { DEFAULT_GAME_ID, getGame } from '@/features/game/config'
import Header from './Header'
import Footer from './Footer'

// 게임별 포인트 컬러를 CSS 변수로 내려준다 → 하위 컴포넌트는 var(--accent)만 사용
export default function MainLayout() {
  const game = useCurrentGame() ?? getGame(DEFAULT_GAME_ID)

  return (
    <div
      className="app"
      style={{ '--accent': game.theme.accent, '--accent-text': game.theme.accentText }}
    >
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}
