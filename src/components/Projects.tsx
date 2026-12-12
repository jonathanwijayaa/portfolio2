import { memo, useMemo, useState } from 'react'
import { projects } from '../data'
import { ExternalLinkIcon, GitHubIcon, ChevronRightIcon } from './Icons'
import { useTheme } from '../ThemeContext'
import type { CardItem } from '../types'
import SectionHeader from './ui/SectionHeader'
import TechBadge from './ui/TechBadge'

const filters = ['All', 'Web', 'Android', 'AI'] as const
function getCategory(title: string, tech: string[]) {
  if (title === 'SealNote') return 'Android'
  if (title.toLowerCase().includes('chatbot')) return 'AI'
  if (tech.some((t) => ['Gemini API', 'News API'].includes(t))) return 'AI'
  return 'Web'
}

function Projects({ selectedCard, onSelect }: { selectedCard: CardItem | null; onSelect: (card: CardItem) => void }) {
  const { C } = useTheme()
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const visibleProjects = useMemo(() => projects.filter((project) => filter === 'All' || getCategory(project.title, project.tech) === filter), [filter])

  return (
    <section id="projects" aria-label="Projects" className="mb-20 scroll-mt-20 lg:mb-28 lg:scroll-mt-24">
      <SectionHeader title="Selected Work" sticky />
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div><p className="text-xs uppercase tracking-[.2em] font-semibold mb-2" style={{ color: C.accent }}>A selection of things I've built</p><h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight" style={{ color: C.textPrimary }}>Selected Work<span style={{ color: C.accent }}>.</span></h2></div>
        <div className="flex flex-wrap gap-2" aria-label="Filter projects">
          {filters.map((item) => <button key={item} onClick={() => setFilter(item)} aria-pressed={filter === item} className="rounded-full px-3.5 py-2 text-xs font-semibold transition-colors" style={{ background: filter === item ? C.accent : C.surface, color: filter === item ? C.bg : C.textMuted, border: `1px solid ${filter === item ? C.accent : C.border}` }}>{item}</button>)}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {visibleProjects.map((project, i) => {
          const cardItem: CardItem = { ...project, type: 'project' }
          const isSelected = selectedCard?.title === project.title
          const wide = filter === 'All' && i === 0
          return <article key={project.title} className={`surface-card group overflow-hidden ${wide ? 'sm:col-span-2 sm:grid sm:grid-cols-[1.2fr_1fr]' : 'flex flex-col'}`} style={{ borderColor: isSelected ? C.accent : C.border, boxShadow: isSelected ? `0 10px 30px ${C.accentGlow}` : undefined }}>
            <button type="button" onClick={() => onSelect(cardItem)} className={`block w-full overflow-hidden text-left ${wide ? 'sm:h-full' : ''}`} aria-label={`View details for ${project.title}`}>
              <div className={`relative overflow-hidden ${wide ? 'aspect-[16/9] sm:aspect-auto sm:h-full sm:min-h-[250px]' : 'aspect-[16/10]'}`} style={{ background: C.surfaceHigh }}>
                {project.image ? <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} /> : <div className="absolute inset-0 flex items-center justify-center"><span className="font-display text-5xl font-semibold" style={{ color: C.accent }}>JW<span className="text-xl"> / </span>AI</span></div>}
              </div>
            </button>
            <div className="flex flex-col justify-between p-5 lg:p-6">
              <div><div className="flex items-center justify-between gap-3 mb-3"><span className="text-[10px] font-semibold uppercase tracking-[.18em]" style={{ color: C.accent }}>{getCategory(project.title, project.tech)} project</span><span className="text-xs" style={{ color: C.textMuted }}>0{i + 1}</span></div>
                <button type="button" onClick={() => onSelect(cardItem)} className="text-left font-display text-lg lg:text-xl font-semibold leading-snug mb-3" style={{ color: C.textPrimary }}>{project.title}</button>
                <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: C.textMuted }}>{project.description[0]}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">{project.tech.slice(0, wide ? 6 : 4).map((t) => <TechBadge key={t} name={t} variant="compact" />)}</div>
              </div>
              <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: C.border }}>
                <button type="button" onClick={() => onSelect(cardItem)} className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: C.accent }}>Explore project <ChevronRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" /></button>
                <div className="flex items-center gap-3">{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub`} style={{ color: C.textMuted }} onClick={(e) => e.stopPropagation()}><GitHubIcon className="w-4 h-4" /></a>}{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`} style={{ color: C.textMuted }} onClick={(e) => e.stopPropagation()}><ExternalLinkIcon className="w-4 h-4" /></a>}</div>
              </div>
            </div>
          </article>
        })}
      </div>
    </section>
  )
}
export default memo(Projects)
