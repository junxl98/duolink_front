import PostRow from './PostRow'
import './PostTable.css'

// 모집글 목록 / 내 모집글 등에서 재사용하는 공통 테이블
export default function PostTable({ game, posts, onRowClick }) {
  return (
    <div className="post-table">
      <div className="post-table__head">
        <div className="col-title">제목</div>
        <div className="col-leader">그룹장</div>
        <div className="col-mode">모드</div>
        <div className="col-tier">티어 범위</div>
        <div className="col-slots">슬롯 현황</div>
        <div className="col-mic">음성</div>
        <div className="col-status">상태</div>
      </div>

      {posts.map((p) => (
        <PostRow key={p.id} game={game} post={p} onClick={onRowClick} />
      ))}
    </div>
  )
}
