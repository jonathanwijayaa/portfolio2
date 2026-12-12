import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react'
import type { Theme, ThemeTokens } from './types'

const dark: ThemeTokens = {
  bg:            '#252923',
  surface:       '#30372F',
  surfaceHigh:   '#3B4438',
  border:        'rgba(231, 224, 212, 0.14)',
  borderHover:   'rgba(167, 175, 152, 0.42)',
  textPrimary:   '#F4F0E8',
  textSecondary: '#E7E0D4',
  textMuted:     '#A7AF98',
  accent:        '#B7C19F',
  accentDim:     'rgba(167, 175, 152, 0.16)',
  accentGlow:    'rgba(167, 175, 152, 0.10)',
}

const light: ThemeTokens = {
  bg:            '#F4F0E8',
  surface:       '#FFFCF6',
  surfaceHigh:   '#E7E0D4',
  border:        '#DED6C8',
  borderHover:   '#A7AF98',
  textPrimary:   '#252923',
  textSecondary: '#41483E',
  textMuted:     '#747B6C',
  accent:        '#68765B',
  accentDim:     'rgba(104, 118, 91, 0.12)',
  accentGlow:    'rgba(104, 118, 91, 0.08)',
}
interface ThemeCtx {
  mode: Theme
  C: ThemeTokens
  toggle: () => void
}

const ThemeContext = createContext<ThemeCtx | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }
    return 'light'
  })

  const C = mode === 'dark' ? dark : light

  const toggle = useCallback(() => {
    document.documentElement.classList.add('disable-transitions')
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
    requestAnimationFrame(() => document.documentElement.classList.remove('disable-transitions'))
  }, [])

  useEffect(() => {
    localStorage.setItem('theme', mode)
    document.documentElement.setAttribute('data-theme', mode)
  }, [mode])

  const value = useMemo(() => ({ mode, C, toggle }), [mode, C, toggle])

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeCtx {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}