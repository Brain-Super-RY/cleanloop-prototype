import { Moon, Sun } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'

export function ThemeToggle({ variant = 'segmented', surface = 'card' }) {
  const { theme, toggleTheme } = usePrototype()
  const isDark = theme === 'dark'

  if (variant === 'pill') {
    const cls =
      surface === 'sidebar'
        ? 'bg-cl-sidebar-sub border-cl-sidebar-border text-cl-sidebar-ink hover:bg-cl-sidebar-hover'
        : 'bg-cl-surface border-cl-border text-cl-ink hover:bg-cl-tint'
    return (
      <button
        type="button"
        onClick={() => toggleTheme()}
        aria-label={isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'}
        aria-pressed={isDark}
        className={`min-h-[40px] px-3 py-1.5 rounded-full border inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer ${cls}`}
      >
        {isDark ? (
          <>
            <Sun className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Terang</span>
          </>
        ) : (
          <>
            <Moon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Gelap</span>
          </>
        )}
      </button>
    )
  }

  if (variant === 'icon') {
    const cls =
      surface === 'sidebar'
        ? 'bg-cl-sidebar-sub border-cl-sidebar-border text-cl-sidebar-soft hover:bg-cl-sidebar-hover hover:text-cl-sidebar-ink'
        : 'bg-cl-surface border-cl-border text-cl-ink hover:bg-cl-tint'
    return (
      <button
        type="button"
        onClick={() => toggleTheme()}
        aria-label={isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'}
        aria-pressed={isDark}
        className={`min-w-[44px] min-h-[44px] rounded-full border flex items-center justify-center cursor-pointer ${cls}`}
      >
        {isDark ? (
          <Sun className="w-4 h-4" strokeWidth={1.5} />
        ) : (
          <Moon className="w-4 h-4" strokeWidth={1.5} />
        )}
      </button>
    )
  }

  const wrapperCls =
    surface === 'sidebar'
      ? 'bg-cl-sidebar-sub border-cl-sidebar-border'
      : 'bg-cl-muted-surface border-cl-border'

  const getOptionCls = (active) => {
    if (surface === 'sidebar') {
      return active
        ? 'bg-cl-sidebar-hover text-cl-sidebar-ink border border-cl-sidebar-active-border'
        : 'text-cl-sidebar-muted hover:text-cl-sidebar-ink border border-transparent'
    }
    return active
      ? 'bg-cl-surface text-cl-ink border border-cl-border'
      : 'text-cl-muted hover:text-cl-ink border border-transparent'
  }

  return (
    <div
      className={`grid grid-cols-2 gap-1 p-1 rounded-lg border ${wrapperCls}`}
      role="group"
      aria-label="Tema tampilan"
    >
      <button
        type="button"
        onClick={() => toggleTheme('light')}
        aria-pressed={!isDark}
        className={`min-h-[40px] flex items-center justify-center gap-2 px-3 py-2 rounded-md text-xs font-medium cursor-pointer ${getOptionCls(!isDark)}`}
      >
        <Sun className="w-4 h-4" strokeWidth={1.5} />
        <span>Terang</span>
      </button>
      <button
        type="button"
        onClick={() => toggleTheme('dark')}
        aria-pressed={isDark}
        className={`min-h-[40px] flex items-center justify-center gap-2 px-3 py-2 rounded-md text-xs font-medium cursor-pointer ${getOptionCls(isDark)}`}
      >
        <Moon className="w-4 h-4" strokeWidth={1.5} />
        <span>Gelap</span>
      </button>
    </div>
  )
}
