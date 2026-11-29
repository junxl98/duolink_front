// 모든 게임 공통 필터 구조 — 옵션만 게임 설정에서 가져온다
export const ALL = 'all'

export const buildFilters = (game) => [
  {
    key: 'mode',
    label: '게임 모드',
    options: [{ value: ALL, label: '전체 모드' }, ...game.modes.map((m) => ({ value: m.id, label: m.label }))],
  },
  {
    key: 'position',
    label: '포지션',
    options: [{ value: ALL, label: '전체 포지션' }, ...game.positions.map((p) => ({ value: p.id, label: p.label }))],
  },
  {
    key: 'tier',
    label: '티어',
    options: [{ value: ALL, label: '전체 티어' }, ...game.tiers.map((t) => ({ value: t, label: t }))],
  },
  {
    key: 'mic',
    label: '마이크',
    options: [
      { value: ALL, label: '무관' },
      { value: 'required', label: '필수' },
      { value: 'optional', label: '선택' },
    ],
  },
  {
    key: 'status',
    label: '모집 상태',
    options: [
      { value: ALL, label: '전체' },
      { value: 'open', label: '모집중' },
      { value: 'closed', label: '마감' },
    ],
  },
]

export const initialFilterValues = {
  mode: ALL,
  position: ALL,
  tier: ALL,
  mic: ALL,
  status: ALL,
}
