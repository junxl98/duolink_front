import RoleIcon from './RoleIcon'
import './SlotIcons.css'

// 목록 테이블용 축소 슬롯 표시 (채워짐 = 강조, 빈자리 = 회색)
export default function SlotIcons({ slots, muted = false }) {
  return (
    <div className={`slot-icons ${muted ? 'is-muted' : ''}`}>
      {slots.map((slot, i) => (
        <span
          key={i}
          className={`slot-icon ${slot.user ? 'is-filled' : ''}`}
          title={slot.user ? slot.user.name : '빈자리'}
        >
          <RoleIcon role={slot.role} />
        </span>
      ))}
    </div>
  )
}
