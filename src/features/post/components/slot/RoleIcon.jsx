// 자체 제작 역할/포지션 아이콘 (공식 에셋 사용 금지)
// 정의되지 않은 role 은 'any'(사람) 아이콘으로 표시
const PATHS = {
  // 오버워치
  tank: <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />,
  damage: (
    <>
      <path d="M5 19L19 5" />
      <path d="M10 5h9v9" />
    </>
  ),
  support: <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />,

  // 리그 오브 레전드
  top: (
    <>
      <path d="M4 20V4h16" />
      <path d="M9 15V9h6" />
    </>
  ),
  jungle: <path d="M5 4c1 6 3 11 7 16 4-5 6-10 7-16-2 3-4 5-7 6-3-1-5-3-7-6z" />,
  mid: (
    <>
      <path d="M4 20L20 4" />
      <path d="M4 12V4h8" />
      <path d="M20 12v8h-8" />
    </>
  ),
  adc: <path d="M12 3l8 9-8 9-8-9z" />,

  any: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </>
  ),
}

export default function RoleIcon({ role, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {PATHS[role] ?? PATHS.any}
    </svg>
  )
}
