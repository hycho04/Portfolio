export type Discipline = 'planning' | 'design' | 'development' | 'marketing'

export type Project = {
  name: string
  discipline: Discipline
  cover: string
  coverPosition?: string
  shortName?: string
  summary: string
  year: string
  roles: string[]
  url: string
  award?: string
}

export const projects: Project[] = [
  {
    name: "견수성찬 · 광고 운영 플랫폼 개발",
    shortName: "견수성찬 Ads Ops",
    cover: "gyeonsu-platform.jpg",
    coverPosition: "50% 0%",
    discipline: "development",
    summary: "광고 분석·변경 승인·보고를 연결한 웹 플랫폼",
    year: "2026",
    roles: ["기획","프론트엔드","백엔드"],
    url: "https://app.notion.com/p/43ec9588d4bb8104b181d2581cf40380",
  },
  {
    name: "오작교",
    cover: "notion/ojakgyo.webp",
    discipline: "design",
    summary: "65세 이상 시니어 데이팅 모바일 웹",
    year: "2026",
    roles: ["기획","디자인","프론트엔드"],
    url: "https://app.notion.com/p/434c9588d4bb80c1929dc8bd34f98db9",
    award: "대상",
  },
  {
    name: "Pozit",
    cover: "notion/pozit.webp",
    coverPosition: "50% 87.51%",
    discipline: "planning",
    summary: "여행 계획부터 위치 기반 방문 인증, 사진 기록까지 연결하는 여행 앱",
    year: "2026",
    roles: ["PM","기획","디자인","프론트엔드"],
    url: "https://app.notion.com/p/d67c9588d4bb8270ae4901e56b71935f",
  },
  {
    name: "온도",
    cover: "notion/ondo.webp",
    coverPosition: "50% 0%",
    discipline: "development",
    summary: "주변 사람에게 도움을 요청하고 위치 기반으로 연결하는 서비스",
    year: "2026",
    roles: ["기획","프론트엔드"],
    url: "https://app.notion.com/p/832c9588d4bb82ae885781ae02855b88",
  },
  {
    name: "쏠베이",
    cover: "notion/ssolbay.webp",
    discipline: "planning",
    summary: "설문조사하고 SolSol(쏠쏠)하게 용돈 버는 서비스",
    year: "2025",
    roles: ["기획"],
    url: "https://app.notion.com/p/ed8c9588d4bb830ca07181a6b99fae95",
    award: "대상",
  },
  {
    name: "견수성찬 검색광고 운영",
    cover: "notion/gyeonsu.webp",
    discipline: "marketing",
    shortName: "견수성찬",
    summary: "검색광고 운영과 구매 데이터 기반 전환 개선",
    year: "2026",
    roles: ["마케팅","기획","디자인","데이터 분석"],
    url: "https://app.notion.com/p/434c9588d4bb808197bdd02180133c99",
  },
  {
    name: "견수성찬 · 브랜드 마케팅 운영",
    cover: "notion/gyeonsu.webp",
    discipline: "marketing",
    summary: "쇼핑검색 광고 운영과 브랜드 마케팅 확장",
    year: "2026",
    roles: ["마케팅","기획","데이터 분석"],
    url: "https://app.notion.com/p/43fc9588d4bb8162a907d1197896a0a1",
  },
  {
    name: "Bitok",
    cover: "notion/bitok.webp",
    coverPosition: "50% 0%",
    discipline: "development",
    summary: "외국인 방문자가 한국 식당 메뉴의 알레르기·식단 관련 재료를 확인하도록 돕는 앱",
    year: "2026",
    roles: ["PM","기획","디자인","백엔드"],
    url: "https://app.notion.com/p/3b1c9588d4bb8091b655f4762d339b92",
  },
  {
    name: "NOL 통합 여가 플랫폼 이용 활성화 전략",
    cover: "notion/nol.webp",
    discipline: "marketing",
    shortName: "NOL 활성화 전략",
    summary: "NOL 서비스 개선 기획 및 UI/UX 디자인",
    year: "2026",
    roles: ["디자인","기획","데이터 분석"],
    url: "https://app.notion.com/p/434c9588d4bb801cb939e6b2e7da35ca",
  },
  {
    name: "Pauze",
    cover: "notion/pauze.webp",
    coverPosition: "50% 0%",
    discipline: "development",
    summary: "HSP를 위한 감각 안정 서비스",
    year: "2026",
    roles: ["백엔드"],
    url: "https://app.notion.com/p/417c9588d4bb83248dad01f41502123e",
  },
  {
    name: "정관장 광고 캠페인 기획",
    cover: "notion/jungkwanjang.webp",
    discipline: "marketing",
    shortName: "정관장 IMC",
    summary: "Z세대의 성장통을 ‘청춘통’으로 재해석한 정관장 IMC 캠페인",
    year: "2026",
    roles: ["기획","디자인","프론트엔드"],
    url: "https://app.notion.com/p/059c9588d4bb83fe9a748186d81384b1",
  },
  {
    name: "혼유!",
    cover: "notion/honyu.webp",
    discipline: "design",
    summary: "혼자 노는 당신을 위한, 데이터 기반 혼놀 코스 추천 플랫폼",
    year: "2025",
    roles: ["PM","기획","디자인","데이터 분석"],
    url: "https://app.notion.com/p/fb2c9588d4bb83fb8ca801eeae517609",
    award: "우수상",
  },
]
