import { memo, useState } from 'react'
import { skillCategories } from '../data'
import { useTheme } from '../ThemeContext'
import SectionHeader from './ui/SectionHeader'

function Skills() {
  const { C } = useTheme()
  const [activeCategory, setActiveCategory] = useState(skillCategories[0]?.category ?? '')
  const active = skillCategories.find((group) => group.category === activeCategory) ?? skillCategories[0]

  return (
    <section id="skills" aria-label="Skills" className="mb-20 scroll-mt-28 lg:mb-28 max-w-full">
      <SectionHeader title="Skills" sticky />
      <div className="mb-6"><p className="text-xs uppercase tracking-[.2em] font-semibold mb-2" style={{ color: C.accent }}>Tools of the trade</p><h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight mb-5" style={{ color: C.textPrimary }}>Skills &amp; Technologies<span style={{ color: C.accent }}>.</span></h2></div>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
        {skillCategories.map((group) => (
          <button key={group.category} role="tab" aria-selected={activeCategory === group.category}
            onClick={() => setActiveCategory(group.category)}
            className="rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200"
            style={{ background: activeCategory === group.category ? C.accent : C.surface, color: activeCategory === group.category ? C.bg : C.textMuted, border: `1px solid ${activeCategory === group.category ? C.accent : C.border}` }}>
            {group.category}
          </button>
        ))}
      </div>
      {active && <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="tabpanel">
        {active.skills.map((skill) => (
          <div key={skill.name} className="surface-card flex items-center gap-3 px-4 py-4 min-h-[68px]">
            {skill.icon ? <img src={skill.icon} alt="" className="h-6 w-6 object-contain" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} /> : <span className="h-2 w-2 rounded-full shrink-0" style={{ background: C.accent }} />}
            <span className="text-sm font-medium" style={{ color: C.textPrimary }}>{skill.name}</span>
          </div>
        ))}
      </div>}
    </section>
  )
}
export default memo(Skills)
