import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { GAMES, DEFAULT_GAME_ID, getGame } from '@/features/game/config'
import Pagination from '@/shared/components/Pagination'
import { initialFilterValues } from '../constants/filters'
import { usePosts } from '../hooks/usePosts'
import PostFilter from '../components/PostFilter'
import PostTable from '../components/PostTable'
import './PostListPage.css'

const PAGE_SIZE = 10

export default function PostListPage() {
  const { game: gameId } = useParams()
  const game = getGame(gameId)

  if (!game) return <Navigate to={`/posts/${DEFAULT_GAME_ID}`} replace />

  // key 로 게임이 바뀌면 필터/페이지 상태를 초기화
  return <PostListContent key={game.id} game={game} />
}

function PostListContent({ game }) {
  const navigate = useNavigate()
  const [filters, setFilters] = useState(initialFilterValues)
  const [showFilter, setShowFilter] = useState(true)
  const [sort, setSort] = useState('latest') // TODO: 정렬 적용
  const [page, setPage] = useState(1)

  const { posts, total, isLoading } = usePosts({ gameId: game.id, filters, page, size: PAGE_SIZE })

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const goCreate = () => navigate(`/posts/${game.id}/create`)

  const changeFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
    setPage(1)
  }

  const resetFilters = () => {
    setFilters(initialFilterValues)
    setPage(1)
  }

  return (
    <main className="post-list container">
      <section className="post-list__hero">
        <h1>함께 이길 파티를 찾아보세요</h1>
        <p>내 플레이 스타일에 맞는 동료와 다음 한 판을 시작하세요.</p>
      </section>

      <div className="post-list__game-bar">
        <div className="game-tabs">
          {GAMES.map((g) => (
            <Link key={g.id} to={`/posts/${g.id}`} className={`game-tab ${g.id === game.id ? 'is-active' : ''}`}>
              {g.shortName} · {g.name}
            </Link>
          ))}
        </div>
        <strong className="post-list__count">{total}개의 파티</strong>
      </div>

      {showFilter && <PostFilter game={game} values={filters} onChange={changeFilter} onReset={resetFilters} />}

      <div className="post-list__toolbar">
        <h2>
          전체 파티 <span>{total}</span>
        </h2>
        <div className="post-list__actions">
          <button className={`btn btn--ghost ${showFilter ? 'is-active' : ''}`} onClick={() => setShowFilter((v) => !v)}>
            필터
          </button>
          <select className="select select--bare" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="latest">최신순</option>
            <option value="slots">빈자리순</option>
          </select>
          <button className="btn btn--primary" onClick={goCreate}>
            + 만들기
          </button>
        </div>
      </div>

      {!isLoading && total === 0 ? (
        <div className="panel post-list__empty">조건에 맞는 파티가 없어요.</div>
      ) : (
        <PostTable game={game} posts={posts} onRowClick={(p) => navigate(`/posts/${game.id}/${p.id}`)} />
      )}

      <div className="post-list__footer">
        <div className="legend">
          <span>✓ 참여 완료</span>
          <span>+ 빈 슬롯</span>
        </div>
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </main>
  )
}
