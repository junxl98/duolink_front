// 확장 예정 게임 — 모드/슬롯 구성은 기획 확정 후 수정
export const valorant = {
  id: 'val',
  name: '발로란트',
  shortName: 'VAL',
  theme: { accent: '#ff4655', accentText: '#1a0608' },
  modes: [
    { id: 'competitive', label: '경쟁전', slots: Array(5).fill('any') },
    { id: 'unrated', label: '일반전', slots: Array(5).fill('any') },
  ],
  positions: [
    { id: 'duelist', label: '타격대' },
    { id: 'initiator', label: '척후대' },
    { id: 'controller', label: '전략가' },
    { id: 'sentinel', label: '감시자' },
  ],
  tiers: ['아이언', '브론즈', '실버', '골드', '플래티넘', '다이아몬드', '초월자', '불멸', '레디언트'],
}
