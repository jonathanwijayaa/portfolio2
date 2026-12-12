import { useTheme } from '../ThemeContext'

export default function InteractiveBackground() {
  const { mode } = useTheme()
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 transition-colors duration-500" style={{ backgroundColor: mode === 'dark' ? '#252923' : '#F4F0E8' }} />
      <div className="absolute -top-48 -right-40 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-20" style={{ background: mode === 'dark' ? '#68765B' : '#D8CBB8' }} />
      <div className="absolute bottom-0 -left-48 h-[26rem] w-[26rem] rounded-full blur-3xl opacity-15" style={{ background: mode === 'dark' ? '#A7AF98' : '#A7AF98' }} />
      <div className="absolute inset-0 opacity-40 portfolio-shell" />
    </div>
  )
}
