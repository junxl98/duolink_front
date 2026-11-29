import { Navigate, Route, Routes } from 'react-router-dom'
import { DEFAULT_GAME_ID } from '@/features/game/config'
import PostListPage from '@/features/post/pages/PostListPage'
import MainLayout from './layout/MainLayout'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* TODO: 메인(게임 선택) 페이지 만들면 교체 */}
        <Route index element={<Navigate to={`/posts/${DEFAULT_GAME_ID}`} replace />} />
        <Route path="posts/:game" element={<PostListPage />} />
        {/* 이후 추가 예정: posts/:game/create, posts/:game/:id, mypage, login, chat ... */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
