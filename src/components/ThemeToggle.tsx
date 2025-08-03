'use client'

import { useTheme } from '@/contexts/ThemeContext'
import Button from '@/components/Button'

export default function ThemeToggle() {

    const { theme, toggleTheme } = useTheme()

    return (
        <div className="widget">
        <h3>
          <span className="widget-icon">🎨</span>
          Theme Switcher
          <span className="pattern-badge">Context API</span>
        </h3>
        <p className="text-sm mb-4" style={{ color: 'var(--muted-foreground)' }}>
          Global state without prop drilling
        </p>
        <div className="text-center">
          <div className="text-xl mb-4">
            Current theme: <strong>{theme}</strong>
          </div>
          <Button onClick={toggleTheme}>
            Switch to {theme === 'light' ? '🌙 Dark' : '☀️ Light'} mode
          </Button>
        </div>
      </div>
    )
}