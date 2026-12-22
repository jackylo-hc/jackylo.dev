'use client'

import { HalfMoon, SunLight } from 'iconoir-react'
import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

function readTheme(): Theme {
  const current = document.documentElement.getAttribute('data-theme')
  return current === 'dark' ? 'dark' : 'light'
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    setTheme(readTheme())
  }, [])

  const next: Theme = theme === 'light' ? 'dark' : 'light'

  return (
    <button
      type="button"
      className="text-themeOrange rounded-full p-2 bg-themeSurface border border-themeLightBlue/50 shadow-sm"
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={() => {
        document.documentElement.setAttribute('data-theme', next)
        localStorage.setItem('theme', next)
        setTheme(next)
      }}
    >
      {theme === 'light' ? (
        <HalfMoon strokeWidth={2} width={24} height={24} />
      ) : (
        <SunLight strokeWidth={2} width={24} height={24} />
      )}
    </button>
  )
}
