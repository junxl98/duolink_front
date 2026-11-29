// 임시 목업 데이터 — API 연동 시 제거
// slot: { role, user: { name, tier } | null, isLeader? }
// role 은 게임 설정의 position id 또는 'any'

const u = (name, tier) => ({ name, tier })
const empty = (role) => ({ role, user: null })

export const POSTS = [
  // ── 오버워치 ──
  {
    id: 1,
    game: 'ow',
    mode: 'role',
    title: '다이아 이상 힐러 구합니다',
    content: '다이아 이상 힐러 구합니다! 탱커랑 딜러 두 명 대기 중이에요.\n마이크 켜고 합 맞추실 분 환영합니다.\n서로 존중하면서 즐겁게 플레이해요.',
    leader: '시로',
    mic: 'required',
    tierRange: ['다이아', '마스터'],
    status: 'open',
    createdAt: '2분 전',
    slots: [
      { role: 'tank', user: u('시로', '다이아 2'), isLeader: true },
      { role: 'damage', user: u('Rex', '다이아 3') },
      empty('damage'),
      empty('support'),
      empty('support'),
    ],
  },
  {
    id: 2,
    game: 'ow',
    mode: 'quick',
    title: '즐겜할 사람 오세요',
    content: '',
    leader: 'BlackWolf',
    mic: 'required',
    tierRange: null, // 전체
    status: 'open',
    createdAt: '방금 전',
    slots: [
      { role: 'tank', user: u('BlackWolf', '골드 1'), isLeader: true },
      { role: 'damage', user: u('Yuki', '골드 3') },
      empty('damage'),
      empty('support'),
      empty('support'),
    ],
  },
  {
    id: 3,
    game: 'ow',
    mode: 'open',
    title: '자유경쟁 같이 하실 분',
    content: '',
    leader: 'Nova',
    mic: 'required',
    tierRange: ['골드', '플래티넘'],
    status: 'open',
    createdAt: '방금 전',
    slots: [
      { role: 'any', user: u('Nova', '골드 2'), isLeader: true },
      ...Array.from({ length: 5 }, () => empty('any')),
    ],
  },
  {
    id: 4,
    game: 'ow',
    mode: 'role',
    title: '내전 인원 다 모였습니다 감사합니다',
    content: '',
    leader: '하나비',
    mic: 'required',
    tierRange: ['플래티넘', '다이아'],
    status: 'closed',
    createdAt: '방금 전',
    slots: [
      { role: 'tank', user: u('하나비', '다이아 5'), isLeader: true },
      { role: 'damage', user: u('Jin', '플래티넘 1') },
      { role: 'damage', user: u('Kai', '플래티넘 2') },
      { role: 'support', user: u('Mero', '다이아 3') },
      { role: 'support', user: u('Sua', '다이아 4') },
    ],
  },

  // ── 리그 오브 레전드 ──
  {
    id: 5,
    game: 'lol',
    mode: 'solo',
    title: '솔랭 듀오 구함 미드/서폿',
    content: '서포터 유저와 편하게 듀오 하고 싶어요.\n서로 피드백 주고받으며 즐겁게 올려봐요!',
    leader: '달빛검사',
    mic: 'required',
    tierRange: ['골드', '플래티넘'],
    status: 'open',
    createdAt: '2분 전',
    slots: [{ role: 'mid', user: u('달빛검사', '골드 1'), isLeader: true }, empty('support')],
  },
  {
    id: 6,
    game: 'lol',
    mode: 'flex',
    title: '자랭 5인큐 탑 정글 구해요',
    content: '',
    leader: 'MoonRise',
    mic: 'required',
    tierRange: ['실버', '골드'],
    status: 'open',
    createdAt: '방금 전',
    slots: [
      empty('top'),
      empty('jungle'),
      { role: 'mid', user: u('MoonRise', '골드 4'), isLeader: true },
      { role: 'adc', user: u('Storm', '실버 1') },
      { role: 'support', user: u('Lily', '골드 3') },
    ],
  },
  {
    id: 7,
    game: 'lol',
    mode: 'aram',
    title: '칼바람 같이 할 사람~',
    content: '',
    leader: '어쩌구',
    mic: 'required',
    tierRange: null,
    status: 'open',
    createdAt: '방금 전',
    slots: [
      { role: 'any', user: u('어쩌구', '실버 2'), isLeader: true },
      ...Array.from({ length: 4 }, () => empty('any')),
    ],
  },
]
