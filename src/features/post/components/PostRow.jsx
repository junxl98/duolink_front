import { getMode } from '@/features/game/config'
import SlotIcons from './slot/SlotIcons'

const MIC_LABEL = { required: '필수', optional: '선택' }

export default function PostRow({ game, post, onClick }) {
  const filled = post.slots.filter((s) => s.user).length
  const total = post.slots.length
  const isClosed = post.status === 'closed'
  const mode = getMode(game, post.mode)
  const tierText = post.tierRange ? `${post.tierRange[0]} – ${post.tierRange[1]}` : '전체'

  return (
    <article className={`post-row ${isClosed ? 'is-closed' : ''}`} onClick={() => onClick?.(post)}>
      <div className="col-title">
        <strong>{post.title}</strong>
        <small>{post.createdAt}</small>
      </div>
      <div className="col-leader">{post.leader}</div>
      <div className="col-mode">{mode?.label}</div>
      <div className="col-tier">{tierText}</div>
      <div className="col-slots">
        <small>
          {filled} / {total} · {isClosed ? '모집 완료' : `${total - filled}자리 모집`}
        </small>
        <SlotIcons slots={post.slots} muted={isClosed} />
      </div>
      <div className="col-mic">{MIC_LABEL[post.mic]}</div>
      <div className={`col-status ${isClosed ? 'is-closed' : 'is-open'}`}>{isClosed ? '마감' : '모집중'}</div>
    </article>
  )
}
