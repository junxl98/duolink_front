import { ALL } from '../constants/filters'
import { POSTS } from '../mocks/posts'

// 모집글 데이터 접근 계층 (≈ Repository)
// 지금은 목업 데이터를 서버처럼 필터링해서 돌려준다.
// TODO: 백엔드 연동 시 함수 시그니처는 유지하고 내부만 HTTP 요청으로 교체

const matches = (post, gameId, filters) => {
  if (post.game !== gameId) return false
  if (filters.mode !== ALL && post.mode !== filters.mode) return false
  if (filters.position !== ALL && !post.slots.some((s) => !s.user && s.role === filters.position)) return false
  if (filters.mic !== ALL && post.mic !== filters.mic) return false
  if (filters.status !== ALL && post.status !== filters.status) return false
  // TODO: 티어 필터 (tierRange 비교)
  return true
}

/**
 * @returns {Promise<{ items: object[], total: number }>}
 */
export async function fetchPosts({ gameId, filters, page, size }) {
  const filtered = POSTS.filter((p) => matches(p, gameId, filters))
  return {
    items: filtered.slice((page - 1) * size, page * size),
    total: filtered.length,
  }
}
