import { useState } from 'react'
import { ArrowLeft, Bell, CalendarClock, CheckCheck, PackageSearch, Tag } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'

const CAT_FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'order', label: 'Pesanan' },
  { key: 'reminder', label: 'Pengingat' },
  { key: 'promo', label: 'Promo' },
]

export function NotificationsPage() {
  const { state, goBack, markNotificationRead, markAllNotificationsRead } = usePrototype()
  const [cat, setCat] = useState('all')

  const list = state.notifications.filter((n) => (cat === 'all' ? true : n.category === cat))

  const iconForCat = (category) => {
    if (category === 'order') return PackageSearch
    if (category === 'reminder') return CalendarClock
    if (category === 'promo') return Tag
    return Bell
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => goBack('S04')}
            className="min-w-[44px] min-h-[44px] rounded-lg bg-cl-surface border border-cl-border hover:bg-cl-tint flex items-center justify-center cursor-pointer"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
          </button>
          <div>
            <p className="text-xs font-medium text-cl-muted">Pembaruan Status & Jadwal</p>
            <h1 className="text-xl md:text-2xl font-semibold text-cl-ink">Pusat Notifikasi</h1>
          </div>
        </div>

        <button
          type="button"
          onClick={markAllNotificationsRead}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cl-surface border border-cl-border hover:bg-cl-tint text-xs font-medium text-cl-ink cursor-pointer"
        >
          <CheckCheck className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
          <span>Tandai Semua Dibaca</span>
        </button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {CAT_FILTERS.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCat(c.key)}
            className={`min-h-[44px] px-3 py-2 rounded-md border text-xs font-medium whitespace-nowrap cursor-pointer ${
              cat === c.key
                ? 'bg-cl-cta-ink text-cl-on-cta-ink border-cl-cta-ink'
                : 'bg-cl-surface text-cl-ink border-cl-border hover:bg-cl-tint'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {list.map((n) => {
          const Icon = iconForCat(n.category)
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => markNotificationRead(n)}
              className={`w-full text-left p-4 md:p-5 rounded-xl border flex items-start justify-between gap-4 cursor-pointer ${
                n.unread
                  ? 'bg-cl-surface border-cl-accent shadow-[0_1px_2px_rgba(28,25,23,0.05)]'
                  : 'bg-cl-surface/80 border-cl-border hover:bg-cl-surface'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    n.unread
                      ? 'bg-cl-tint text-cl-accent-ink'
                      : 'bg-cl-muted-surface text-cl-muted'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-semibold text-cl-ink">{n.title}</h2>
                    {n.unread && (
                      <span className="w-2 h-2 rounded-full bg-cl-accent shrink-0" aria-label="Belum dibaca" />
                    )}
                  </div>
                  <p className="text-xs text-cl-muted mt-1 leading-relaxed">{n.body}</p>
                </div>
              </div>
              <span className="font-mono text-xs text-cl-muted shrink-0">{n.timeLabel}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
