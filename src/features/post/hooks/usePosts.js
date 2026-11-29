import { useEffect, useState } from 'react'
import { fetchPosts } from '../api/postApi'

// 모집글 목록 조회 (≈ Service). 페이지는 이 훅만 알면 되고 데이터 출처는 몰라도 된다.
export function usePosts({ gameId, filters, page, size }) {
  const key = JSON.stringify({ gameId, filters, page, size })
  const [result, setResult] = useState({ key: null, data: null })

  useEffect(() => {
    let ignore = false // 응답 순서가 뒤바뀌어도 마지막 요청 결과만 반영
    fetchPosts({ gameId, filters, page, size }).then((data) => {
      if (!ignore) setResult({ key, data })
    })
    return () => {
      ignore = true
    }
  }, [key, gameId, filters, page, size])

  return {
    posts: result.data?.items ?? [],
    total: result.data?.total ?? 0,
    // 새 조건으로 받아오는 중이면 true (이전 결과는 그대로 보여줌)
    isLoading: result.key !== key,
  }
}
