const FIVE_POSITIONS = ['top', 'jungle', 'mid', 'adc', 'support']

export const lol = {
  id: 'lol',
  name: '리그 오브 레전드',
  shortName: 'LoL',
  theme: { accent: '#d9b45f', accentText: '#1c1606' },
  modes: [
    // 솔로랭크: 2인, 각 슬롯의 포지션은 작성자/신청자가 직접 선택
    { id: 'solo', label: '솔로랭크', slots: ['pick', 'pick'] },
    { id: 'flex', label: '자유랭크', slots: FIVE_POSITIONS },
    { id: 'normal', label: '일반게임', slots: FIVE_POSITIONS },
    { id: 'aram', label: '칼바람 나락', slots: Array(5).fill('any') },
  ],
  positions: [
    { id: 'top', label: '탑' },
    { id: 'jungle', label: '정글' },
    { id: 'mid', label: '미드' },
    { id: 'adc', label: '원딜' },
    { id: 'support', label: '서포터' },
  ],
  tiers: ['아이언', '브론즈', '실버', '골드', '플래티넘', '에메랄드', '다이아', '마스터', '그랜드마스터', '챌린저'],
}
