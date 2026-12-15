import { Cable, Code2, MapPin, Sparkles } from 'lucide-react'
import {
  siJavascript, siC, siPython, siFlutter, siFastapi, siReact, siNodedotjs,
  siNotion, siGooglecolab, siGithub, siVercel,
  siTypescript, siVite, siTailwindcss, siReactrouter, siAxios, siExpress,
  siMysql, siPostgresql, siPrisma, siSwagger, siDart, siHtml5, siCss,
} from 'simple-icons'

const icons = {
  JavaScript: [siJavascript, '#b58a00'],
  C: [siC, '#2764aa'],
  Python: [siPython, '#3776ab'],
  Flutter: [siFlutter, '#168bc1'],
  FastAPI: [siFastapi, '#009688'],
  'React.js': [siReact, '#1686a0'],
  React: [siReact, '#1686a0'],
  'HTML/CSS': [siHtml5, '#e34f26'],
  'Node.js': [siNodedotjs, '#43853d'],
  Notion: [siNotion, '#242424'],
  Vercel: [siVercel, '#242424'],
  TypeScript: [siTypescript, '#3178c6'],
  Vite: [siVite, '#646cff'],
  'Tailwind CSS': [siTailwindcss, '#06b6d4'],
  'React Router': [siReactrouter, '#ca4245'],
  Axios: [siAxios, '#671ddf'],
  Express: [siExpress, '#363636'],
  MySQL: [siMysql, '#00758f'],
  PostgreSQL: [siPostgresql, '#336791'],
  Prisma: [siPrisma, '#34445c'],
  Swagger: [siSwagger, '#85a800'],
  Dart: [siDart, '#0175c2'],
  HTML: [siHtml5, '#e34f26'],
  CSS: [siCss, '#1572b6'],
} as const

export function SkillIcon({ name }: { name: string }) {
  if (name === 'Google Colab') return <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24">
    <defs><linearGradient id="colab-colors" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#f9ab00" /><stop offset="50%" stopColor="#f9ab00" /><stop offset="100%" stopColor="#e8710a" />
    </linearGradient></defs>
    <path d={siGooglecolab.path} fill="url(#colab-colors)" />
  </svg></span>
  if (name === 'Java') return <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" strokeLinecap="round">
    <g stroke="#e76f00" strokeWidth="1.3"><path d="M13 2c-5 4 4 4 0 8M16 4c-4 3-5 4-2 6" /></g>
    <g stroke="#5382a1" strokeWidth="1.4"><path d="M6 12c3 1.5 9 1.5 12 0M7 14c1 3 8 4 10 0M18 12c5-1 4 3 0 4M5 19c4 2 12 2 15 0M4 22c5 1.5 12 1.5 16 0" /></g>
  </svg></span>
  if (name === 'Figma') return <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24">
    <path d="M8 2h4v7H8a3.5 3.5 0 0 1 0-7" fill="#f24e1e" />
    <path d="M12 2h3.5a3.5 3.5 0 0 1 0 7H12z" fill="#ff7262" />
    <path d="M8 9h4v7H8a3.5 3.5 0 0 1 0-7" fill="#a259ff" />
    <circle cx="15.5" cy="12.5" r="3.5" fill="#1abcfe" />
    <path d="M8 16h4v3.5A3.5 3.5 0 1 1 8 16" fill="#0acf83" />
  </svg></span>
  if (name === 'Git · GitHub' || name === 'Git/GitHub') return <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="#242424"><path d={siGithub.path} /></svg></span>
  const libraryIcons = { WebSocket: Cable, 'Kakao Maps SDK': MapPin, 'Gemini API': Sparkles, Riverpod: Code2, Dio: Cable, Zustand: Code2, 'Framer Motion': Sparkles, STOMP: Cable, SQLAlchemy: Code2 }
  const LibraryIcon = libraryIcons[name as keyof typeof libraryIcons]
  if (LibraryIcon) return <span className="skill-icon" aria-hidden="true"><LibraryIcon size={18} color="#625e68" /></span>
  if (name === 'Slack') return <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24">
    <rect x="2" y="10" width="9" height="4" rx="2" fill="#e01e5a" /><rect x="6" y="2" width="4" height="7" rx="2" fill="#36c5f0" />
    <rect x="10" y="2" width="4" height="9" rx="2" fill="#36c5f0" /><rect x="15" y="6" width="7" height="4" rx="2" fill="#2eb67d" />
    <rect x="13" y="10" width="9" height="4" rx="2" fill="#2eb67d" /><rect x="14" y="15" width="4" height="7" rx="2" fill="#ecb22e" />
    <rect x="10" y="13" width="4" height="9" rx="2" fill="#e01e5a" />
  </svg></span>
  const wordmarks: Record<string, [string, string, string]> = {
    '네이버 검색광고': ['N', '#03a65a', '#fff'],
    'Adobe Photoshop': ['Ps', '#071e36', '#31a8ff'],
    'Adobe Illustrator': ['Ai', '#330000', '#ff9a00'],
  }
  const wordmark = wordmarks[name]
  if (wordmark) return <span className="skill-icon skill-wordmark" aria-hidden="true" style={{ background: wordmark[1], color: wordmark[2] }}>{wordmark[0]}</span>
  const entry = icons[name as keyof typeof icons]
  if (!entry) return null
  return <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill={entry[1]}><path d={entry[0].path} /></svg></span>
}
