import { Link, NavLink, useNavigate } from 'react-router-dom'
import { GAMES, DEFAULT_GAME_ID } from '@/features/game/config'
import { useCurrentGame } from '@/features/game/hooks/useCurrentGame'
import './Header.css'

export default function Header() {
  const navigate = useNavigate()
  const currentGame = useCurrentGame()
  const writeGameId = currentGame?.id ?? DEFAULT_GAME_ID

  return (
    <header className="header">
      <div className="header__inner container">
        <div className="header__left">
          <Link to="/" className="header__logo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
            </svg>
            <span>DOULINK</span>
          </Link>
          <nav className="header__nav">
            {GAMES.map((g) => (
              <NavLink key={g.id} to={`/posts/${g.id}`} className="header__nav-item">
                {g.name}
              </NavLink>
            ))}
            <NavLink to="/chat" className="header__nav-item">
              채팅
            </NavLink>
          </nav>
        </div>

        <div className="header__right">
          <button className="btn btn--primary" onClick={() => navigate(`/posts/${writeGameId}/create`)}>
            + 모집글 작성
          </button>
          <button className="header__icon-btn" aria-label="알림">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 8a6 6 0 1112 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 003.4 0" />
            </svg>
          </button>
          <button className="header__avatar" aria-label="내 프로필">
            K
          </button>
        </div>
      </div>
    </header>
  )
}
