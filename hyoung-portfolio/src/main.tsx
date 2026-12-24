import React from 'react'
import ReactDOM from 'react-dom/client'
import { ArrowUp, ArrowUpRight, Check, Eye, FileText, Github, Mail, UserRound, Wrench } from 'lucide-react'
import { projects, type Discipline, type Project } from './projects'
import { experience, projectDetails, skills } from './profile'
import { projectStories } from './projectStories'
import { SkillIcon } from './SkillIcon'
import './style.css'

const source = 'https://app.notion.com/p/0ffc9588d4bb82158a0381ab95948de5'
const email = 'hycho8901@gmail.com'
const phone = '010-2977-0135'
const github = 'https://github.com/hycho04'
const navigation = [
  ['#about', 'About'], ['#records', 'Achievements'], ['#skills', 'Skills'],
  ['#work', 'Projects'], ['#contact', 'Contact'],
]

const awards = [
  { year: '2026', name: '39기 SOPT 솝커톤', project: '오작교', result: '대상' },
  { year: '2026', name: 'Solux 프로젝트', project: 'Deartime', result: '우수상' },
  { year: '2025', name: '헤이영 캠퍼스 Hey-Future 서비스 기획', project: '쏠베이', result: '대상' },
  { year: '2025', name: '빅데이터 캠퍼스 활용 아이디어 공모전', project: '혼유!', result: '우수상' },
  { year: '2025', name: 'Solux 프로젝트', project: 'Clong', result: '우수상' },
  { year: '2025', name: '학생참여 교양교과목 신규 개발 공모전', project: 'AI로 하는 노코딩 데이터 분석', result: '장려상' },
]

const disciplines: { id: Discipline; label: string }[] = [
  { id: 'planning', label: 'Planning' },
  { id: 'design', label: 'Design' },
  { id: 'development', label: 'Development' },
  { id: 'marketing', label: 'Marketing' },
]

const roleFilters = [
  { id: 'development', label: '개발', roles: ['프론트엔드', '백엔드'] },
  { id: 'frontend', label: '프론트엔드', roles: ['프론트엔드'] },
  { id: 'backend', label: '백엔드', roles: ['백엔드'] },
  { id: 'planning', label: '기획', roles: ['기획', 'PM'] },
  { id: 'design', label: '디자인', roles: ['디자인', 'UI/UX 디자인'] },
  { id: 'marketing', label: '마케팅', roles: ['마케팅'] },
  { id: 'pm', label: 'PM', roles: ['PM'] },
  { id: 'data', label: '데이터 분석', roles: ['데이터 분석'] },
] as const

type Filter = 'all' | typeof roleFilters[number]['id']

function matchesFilter(project: Project, filter: Filter) {
  if (filter === 'all') return true
  const entry = roleFilters.find(item => item.id === filter)
  return entry?.roles.some(role => project.roles.includes(role)) ?? false
}

// Notion 프로젝트 데이터베이스의 ‘요약’ 속성
const projectSummaries: Record<string, string> = {
  '견수성찬 · 광고 운영 플랫폼 개발': '검색광고 운영을 위한 분석·승인·보고 플랫폼',
  Pozit: '여행의 순간을 남기는 가장 쉬운 방법',
  '오작교': '65세 이상 시니어 데이팅 모바일 웹',
  Pauze: 'HSP를 위한 감각 안정 서비스',
  '온도': '도움이 필요한 순간, 온도를 나누다',
  '견수성찬 검색광고 운영': '검색광고 운영과 구매 데이터 기반 전환 개선',
  '쏠베이': '설문조사하고 SolSol(쏠쏠)하게 용돈 버는 서비스',
  '혼유!': '혼자 노는 당신을 위한, 데이터 기반 혼놀 코스 추천 플랫폼',
  'SOAR WebApp UI 개선': '스탠퍼드 대학교 SurgAI Forge AI-enhanced surgical education',
  '정관장 광고 캠페인 기획': 'Z세대의 성장통을 ‘청춘통’으로 재해석한 정관장 IMC 캠페인',
  PinTrip: '평범한 장소를 오늘만의 비주류 여행지로',
  Bitok: 'Before you bite, check if it’s OK.',
  'NOL 통합 여가 플랫폼 이용 활성화 전략': '공연 예매 이후 흩어진 경험을 하나의 여정으로 연결하다',
  Clong: '거주 공간을 시각화한 신개념 청소 공유 서비스',
  Deartime: '별빛처럼 사라지지 않는 기억을 기록하는 곳',
  'AI로 하는 노코딩 데이터 분석': '비전공자도 데이터 배울 수 있을까요?',
}

function ProjectCard({ project }: { project: Project }) {
  const detail = projectDetails[project.name]
  const story = projectStories[project.name]
  return (
    <article className={`project-card project-card--${project.discipline}`}>
      <div className="project-visual">
      <div className="project-art" onPointerMove={event => {
        if (event.pointerType !== 'mouse') return
        const bounds = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--pointer-x', `${(event.clientX - bounds.left) / bounds.width * 100}%`)
        event.currentTarget.style.setProperty('--pointer-y', `${(event.clientY - bounds.top) / bounds.height * 100}%`)
      }}>
        <img src={`/work/${project.cover}`} alt="" loading="lazy" decoding="async" style={{ objectPosition: project.coverPosition }} />
        <div className="art-actions">
          <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} 상세 보기`} title="상세 보기"><Eye size={19} /><span>상세 보기</span></a>
          {detail?.live && <a href={detail.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} 서비스`} title="서비스"><ArrowUpRight size={19} /><span>서비스</span></a>}
          {detail?.github && <a href={detail.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} GitHub`} title="GitHub"><Github size={19} /><span>GitHub</span></a>}
        </div>
      </div>
      {project.name === '견수성찬 · 광고 운영 플랫폼 개발' && (
        <dl className="project-test-account">
          <div><dt>ID</dt><dd>test@test.com</dd></div>
          <div><dt>PW</dt><dd>testuser1234</dd></div>
        </dl>
      )}
      </div>
      <div className="project-copy">
        <p className="project-meta">{detail?.period || project.year}{project.award && <span className={`award-badge ${awardTone(project.award)}`}>{project.award}</span>}</p>
        <h3>{project.name}</h3>
        <p className="project-summary">{projectSummaries[project.name] ?? project.summary}</p>
        {story && <p className="project-description">{story.description}</p>}
        <dl className="project-properties">
          <div><dt><UserRound size={16} /> 역할</dt><dd>{project.roles.map(role => <span className="property-tag role-tag" key={role}>{role}</span>)}</dd></div>
          {!!detail?.stack.length && <div><dt><Wrench size={16} /> 기술 스택</dt><dd>{detail.stack.map(tech => <span className="property-tag" key={tech}>{tech}</span>)}</dd></div>}
        </dl>
        {story && <>
          <div className="contributions">
            <h4>담당한 일</h4>
            <ul>{story.contributions.map(item => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
          </div>
        </>}
      </div>
    </article>
  )
}

function awardTone(result: string) {
  return result === '대상' || result === '1위' ? 'award-gold' : result === '우수상' ? 'award-silver' : 'award-bronze'
}

function RecordList() {
  return (
    <div className="record-group">
      <h3>Activities</h3>
      <ul className="timeline">
        {experience.filter(item => item.group === '활동' && item.name !== '코딩 스터디').map(item => (
          <li key={item.url}>
            {item.period && <span className="record-period">{item.period}</span>}
            <a href={item.url} target="_blank" rel="noopener noreferrer">{item.name} <ArrowUpRight size={14} /></a>
            <p>{[item.description, ...(item.name.includes('9기 부원') ? ['프론트엔드'] : item.roles)].filter(Boolean).join(' · ')}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [activeNav, setActiveNav] = React.useState('#about')
  const headerRef = React.useRef<HTMLElement>(null)
  const menuButtonRef = React.useRef<HTMLButtonElement>(null)
  const mobileNavRef = React.useRef<HTMLElement>(null)
  const [filter, setFilter] = React.useState<Filter>('all')
  const [mapActive, setMapActive] = React.useState(false)
  const [showFloatingTop, setShowFloatingTop] = React.useState(false)
  const heroRef = React.useRef<HTMLElement>(null)
  const scrollFrameRef = React.useRef(0)
  const filtered = projects.filter(project => matchesFilter(project, filter))

  React.useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setShowFloatingTop(window.scrollY > window.innerHeight * .8)
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  React.useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const threshold = (headerRef.current?.offsetHeight ?? 66) + 32
      let current = navigation[0][0]
      for (const [href] of navigation) {
        const section = document.getElementById(href.slice(1))
        if (section && section.getBoundingClientRect().top <= threshold) current = href
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = '#contact'
      setActiveNav(current)
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [])


  const findAnchorTarget = (hash: string) => {
    try {
      if (hash === '#about' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return document.getElementById('about-content')
      }
      return document.getElementById(decodeURIComponent(hash.slice(1)))
    } catch {
      return null
    }
  }

  const clearAnchorHash = () => {
    if (window.location.hash) {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
    }
  }

  React.useEffect(() => {
    const cancelScroll = () => {
      window.cancelAnimationFrame(scrollFrameRef.current)
      scrollFrameRef.current = 0
    }
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    events.forEach(event => window.addEventListener(event, cancelScroll, { passive: true }))
    return () => {
      cancelScroll()
      events.forEach(event => window.removeEventListener(event, cancelScroll))
    }
  }, [])

  const navigateWithoutHash = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
    const hash = link?.getAttribute('href')
    if (!hash || hash === '#' || link?.target) return
    const target = findAnchorTarget(hash)
    if (!target) return
    event.preventDefault()
    clearAnchorHash()
    if (event.detail === 0) {
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
    }
    window.cancelAnimationFrame(scrollFrameRef.current)
    scrollFrameRef.current = 0
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isNavigation = !!link?.closest('nav') || !!link?.matches('.brand, .footer-top, .floating-top')
    if (reducedMotion || !isNavigation) {
      target.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' })
      return
    }
    const start = window.scrollY
    const margin = Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0
    const destination = Math.max(0, Math.min(
      start + target.getBoundingClientRect().top - margin,
      document.documentElement.scrollHeight - window.innerHeight,
    ))
    const distance = destination - start
    const duration = hash === '#about'
      ? 1050
      : hash === '#top'
        ? Math.min(1600, Math.max(1200, Math.abs(distance) * .32))
        : Math.min(1200, Math.max(550, Math.abs(distance) * .32))
    let started: number | undefined
    const animateScroll = (time: number) => {
      started ??= time
      const progress = Math.min(1, (time - started) / duration)
      const eased = progress * progress * (3 - 2 * progress)
      window.scrollTo({ top: start + distance * eased, behavior: 'instant' })
      scrollFrameRef.current = progress < 1 ? window.requestAnimationFrame(animateScroll) : 0
    }
    scrollFrameRef.current = window.requestAnimationFrame(animateScroll)
  }

  React.useEffect(() => {
    const hash = window.location.hash
    const target = hash && findAnchorTarget(hash)
    if (!target) return
    const frame = window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'instant' })
      clearAnchorHash()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  React.useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches || !('IntersectionObserver' in window)) return
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.page-content section > h2, .section-heading, .record-group, .skill-groups > div, .project-card, .contact-main'))
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          ;(entry.target as HTMLElement).dataset.reveal = 'visible'
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0, rootMargin: '0px 0px -5% 0px' })
    elements.forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight * .95) {
        element.dataset.reveal = 'pending'
        observer.observe(element)
      }
    })
    return () => {
      observer.disconnect()
      elements.forEach(element => delete element.dataset.reveal)
    }
  }, [filter])

  React.useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target) && !mobileNavRef.current?.contains(event.target)) setMenuOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
      if (event.key === 'Tab') {
        const items = [menuButtonRef.current, ...Array.from(mobileNavRef.current?.querySelectorAll('a') ?? [])].filter((item): item is HTMLButtonElement | HTMLAnchorElement => !!item)
        const index = items.indexOf(document.activeElement as HTMLButtonElement | HTMLAnchorElement)
        if (event.shiftKey && index <= 0) { event.preventDefault(); items[items.length - 1]?.focus() }
        else if (!event.shiftKey && index === items.length - 1) { event.preventDefault(); items[0]?.focus() }
      }
    }
    const desktop = window.matchMedia('(min-width: 761px)')
    const onResize = () => { if (desktop.matches) setMenuOpen(false) }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onResize)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusFrame = window.requestAnimationFrame(() => mobileNavRef.current?.querySelector('a')?.focus())
    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  React.useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    let frame = 0
    const smooth = (value: number) => {
      const t = Math.max(0, Math.min(1, value))
      return t * t * (3 - 2 * t)
    }
    const update = () => {
      frame = 0
      const headerHeight = document.querySelector('.header')?.getBoundingClientRect().height ?? 66
      const distance = hero.offsetHeight - (window.innerHeight - headerHeight)
      const progress = Math.max(0, Math.min(1, (headerHeight - hero.getBoundingClientRect().top) / Math.max(1, distance)))
      const lift = smooth((progress - .08) / .76)
      hero.style.setProperty('--overlay-lift', `${-lift * 100}%`)
      hero.style.setProperty('--scroll-hint', String(1 - smooth((progress - .92) / .08)))
      hero.style.setProperty('--orb-reveal', String(smooth((progress - .56) / .25)))
      setMapActive(lift > .96 || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      hero.style.setProperty('--hero-progress', String(progress))
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div id="top" onClick={navigateWithoutHash}>
      <header className="header" ref={headerRef}>
        <div className="shell header-inner">
          <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>조현영</a>
          <button ref={menuButtonRef} className="menu-toggle" type="button" aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(open => !open)}>
            <svg className="menu-symbol" viewBox="0 0 24 24" aria-hidden="true" fill="none">
              <path className="menu-symbol-open" d="M12 5.5h8M8 12h8M4 18.5h8" />
              <path className="menu-symbol-close" d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
          <nav id="main-navigation" aria-label="페이지 바로가기">
            {navigation.map(([href, label]) => <a key={href} href={href} aria-current={activeNav === href ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
        </div>
      </header>
      <nav ref={mobileNavRef} id="mobile-navigation" className={`mobile-navigation${menuOpen ? ' is-open' : ''}`} aria-label="모바일 페이지 바로가기" inert={!menuOpen}>
        <div className="mobile-navigation-inner">
          {navigation.map(([href, label], index) => (
            <a key={href} href={href} style={{ '--item-index': index } as React.CSSProperties} onClick={() => setMenuOpen(false)}>
              <span>{label}</span><ArrowUpRight aria-hidden="true" size={23} />
            </a>
          ))}
        </div>
      </nav>

      <main>
        <section ref={heroRef} className="hero" aria-labelledby="hero-title">
          <div className="hero-stage">
            <div className="hero-orbs capability-map" inert={!mapActive} aria-hidden={!mapActive}>
              {disciplines.map(({ id, label }) => (
                <a key={id} className={`capability-node capability-node--${id}`} href="#work" onClick={() => setFilter(id)}>
                  <strong>{label}</strong>
                  <span>{{ planning: 'Service planning · User flows', design: 'UI/UX · PT Design', development: 'Frontend · Backend', marketing: 'Ads · Analytics' }[id]}</span>
                </a>
              ))}
            </div>
            <div id="about-content" className="hero-about" inert={!mapActive} aria-hidden={!mapActive}>
              <h2>About Me</h2>
              <p>안녕하세요. 서비스 전반을 이해하는 개발자 조현영입니다.</p>
              <p>기획과 UI/UX 디자인을 바탕으로 프론트엔드와 백엔드를 구현합니다. 광고 데이터를 분석하며 서비스 운영 개선에도 참여합니다.</p>
              <div className="hero-education">
                <span>Education</span>
                <strong>숙명여자대학교</strong>
                <p>컴퓨터과학 · 홍보광고학 복수전공</p>
                <p>4.06 / 4.50</p>
              </div>
              <div className="hero-contact">
                <span>Contact</span>
                <a href={`mailto:${email}`}>{email}</a>
                <a href={`tel:${phone}`}>{phone}</a>
              </div>
            </div>
            <div className="hero-overlay" inert={mapActive && !window.matchMedia('(prefers-reduced-motion: reduce)').matches}>
            <div className="hero-overlay-content">
            <div className="hero-title-block">
              <p className="hero-name">Hyoun-Young Cho</p>
              <h1 id="hero-title">조현영</h1>
            </div>
            <div className="hero-introduction">
              <p className="hero-lead">서비스 전반을 이해하는 개발자</p>
            </div>
            <div className="hero-actions">
              <a className="primary-link" href={github} target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>
              <a className="secondary-link" href={source} target="_blank" rel="noopener noreferrer"><FileText size={17} /> 노션 포트폴리오</a>
            </div>
            </div>
            </div>
            <div className="hero-scroll" aria-hidden="true"><span /> Scroll</div>
          </div>
          <div id="about" className="hero-about-anchor" aria-label="About" />
        </section>

        <div className="shell page-content">
          <section id="records" aria-labelledby="records-title">
            <h2 id="records-title">Achievements</h2>
            <div className="record-grid">
              <div className="record-group">
                <h3>Awards</h3>
                <ul className="timeline">
                  {awards.map(award => (
                    <li key={award.project}>
                      <time className="record-period">{award.year}</time>
                      <strong>{award.name}</strong>
                      <p>{award.project} · <b className={`award-badge ${awardTone(award.result)}`}>{award.result}</b></p>
                    </li>
                  ))}
                </ul>
              </div>
              <RecordList />
            </div>
          </section>

          <section id="skills" aria-labelledby="skills-title">
            <h2 id="skills-title">Skills</h2>
            <div className="skill-groups">
              {skills.map(group => (
                <div key={group.label}>
                  <h3>{group.label}</h3>
                  <ul className="tags skill-tags">{group.items.map(item => <li key={item}><SkillIcon name={item} />{item}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>

          <section id="work" aria-labelledby="work-title">
            <div className="section-heading">
              <h2 id="work-title">Projects</h2>
              <a href={source} className="text-link" target="_blank" rel="noopener noreferrer">Notion 포트폴리오 <ArrowUpRight size={15} /></a>
            </div>
            <div className="work-toolbar">
              <div className="filters" role="group" aria-label="프로젝트 분야">
                <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>전체</button>
                {roleFilters.map(({ id, label }) => (
                  <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
                ))}
              </div>
              <span aria-live="polite">{filtered.length}개 프로젝트</span>
            </div>
            <div className="project-list">
              {filtered.map(project => <ProjectCard key={project.url} project={project} />)}
            </div>
          </section>
        </div>
      </main>

      <footer id="contact" className="footer" aria-labelledby="contact-title">
        <div className="shell contact-main">
          <div>
            <h2 id="contact-title">Contact</h2>
          </div>
          <div className="contact-actions">
            <a className="contact-email" href={`mailto:${email}`}><Mail size={19} /> {email}</a>
            <div className="contact-links">
              <a href={`tel:${phone}`}>{phone}</a>
              <a href={github} target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub</a>
              <a href={source} target="_blank" rel="noopener noreferrer"><FileText size={17} /> Notion</a>
            </div>
          </div>
        </div>
        <div className="shell footer-bottom">
          <nav aria-label="하단 바로가기">
            {navigation.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="footer-top" href="#top">맨 위로 <ArrowUp size={16} /></a>
        </div>
      </footer>
      <a
        href="#top"
        className={`floating-top${showFloatingTop && !menuOpen ? ' is-visible' : ''}`}
        aria-label="맨 위로"
        tabIndex={showFloatingTop && !menuOpen ? undefined : -1}
        aria-hidden={!showFloatingTop || menuOpen}
      ><ArrowUp size={21} aria-hidden="true" /></a>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
