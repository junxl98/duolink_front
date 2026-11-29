const ROLE_LOCK = ['tank', 'damage', 'damage', 'support', 'support']

export const overwatch = {
  id: 'ow',
  name: '오버워치',
  shortName: 'OW',
  theme: { accent: '#ff9a3c', accentText: '#1a1206' },
  modes: [
    { id: 'quick', label: '빠른 대전', slots: ROLE_LOCK },
    { id: 'role', label: '역할고정 경쟁전', slots: ROLE_LOCK },
    { id: 'open', label: '자유 경쟁전', slots: Array(6).fill('any') }, // 6v6
  ],
  positions: [
    { id: 'tank', label: '탱커' },
    { id: 'damage', label: '딜러' },
    { id: 'support', label: '서포터' },
  ],
  tiers: ['브론즈', '실버', '골드', '플래티넘', '다이아', '마스터', '그랜드마스터', '챔피언'],
}
