import { useState } from 'react'
import { BellRing, ChevronDown, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { ThemeToggle } from './ThemeToggle'

export function DemoControlBar() {
  const { state, navigate, setSimulatedReminderBanner, resetDemo } = usePrototype()
  const [open, setOpen] = useState(false)

  const quickJumps = [
    { id: 'S01', label: 'S01 Intro' },
    { id: 'S04', label: 'S04 Beranda' },
    { id: 'S09', label: 'S09 Lacak' },
    { id: 'S14', label: 'S14 Jadwal' },
  ]

  return (
    <div className="fixed bottom-20 right-3 md:bottom-5 md:right-5 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="min-h-[44px] flex items-center gap-2 px-3 py-2 rounded-lg bg-cl-sidebar hover:bg-cl-sidebar-sub text-cl-sidebar-ink text-xs font-medium shadow-[0_8px_24px_rgba(28,25,23,0.12)] border border-cl-sidebar-border cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
          <span>
            Mode demo <span className="font-mono text-cl-sidebar-muted">{state.screen}</span>
          </span>
        </button>
      ) : (
        <div className="w-64 bg-cl-sidebar text-cl-sidebar-ink rounded-xl p-4 shadow-[0_8px_24px_rgba(28,25,23,0.14)] border border-cl-sidebar-border animate-sheet-up">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-cl-sidebar-muted">
              Panel evaluasi demo
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2 rounded-lg text-cl-sidebar-muted hover:text-cl-sidebar-ink hover:bg-cl-sidebar-sub cursor-pointer"
              aria-label="Tutup panel demo"
            >
              <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-xs text-cl-sidebar-muted mb-2">Tema Tampilan</p>
              <ThemeToggle variant="segmented" surface="sidebar" />
            </div>

            <div>
              <p className="text-xs text-cl-sidebar-muted mb-2">Lompat ke layar utama</p>
              <div className="grid grid-cols-2 gap-2">
                {quickJumps.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      navigate(q.id)
                      setOpen(false)
                    }}
                    className={`py-2 px-2 rounded-lg text-xs font-medium cursor-pointer ${
                      state.screen === q.id
                        ? 'bg-cl-accent text-cl-on-accent'
                        : 'bg-cl-sidebar-sub hover:bg-cl-sidebar-hover text-cl-sidebar-soft'
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSimulatedReminderBanner(true)
                if (['S01', 'S02', 'S03'].includes(state.screen)) navigate('S04')
                setOpen(false)
              }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-cl-sidebar-sub hover:bg-cl-sidebar-hover text-xs font-medium text-cl-sidebar-soft cursor-pointer"
            >
              <BellRing className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
              Uji Notifikasi Pengingat
            </button>

            <button
              type="button"
              onClick={() => {
                resetDemo()
                setOpen(false)
              }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-cl-sidebar-sub hover:bg-rose-900/70 text-xs font-medium text-cl-sidebar-soft hover:text-rose-200 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
              Reset Data Demo
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
