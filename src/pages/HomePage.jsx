import { useMemo, useState } from 'react'
import {
  Bell,
  Clock,
  MapPin,
  PackageSearch,
  Search,
  Star,
  Tag,
  Truck,
  User,
  Zap,
} from 'lucide-react'
import { ThemeToggle } from '../components/ThemeToggle'
import { usePrototype } from '../context/PrototypeContext'
import {
  formatRupiah,
  getLowestPrice,
  hasExpressService,
  MOCK_LAUNDRIES,
  ORDER_STAGES,
} from '../data/mockLaundries'

const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'open', label: 'Buka Sekarang' },
  { key: 'free_pickup', label: 'Gratis Jemput' },
  { key: 'express', label: 'Ekspres' },
  { key: 'cheapest', label: 'Termurah' },
]

export function HomePage() {
  const {
    primaryAddress,
    formatShortAddress,
    activeOrders,
    unreadNotifCount,
    navigate,
    openDetail,
    openCheckout,
  } = usePrototype()

  const [query, setQuery] = useState('')
  const [activeFilters, setActiveFilters] = useState([])

  const toggleFilter = (key) => {
    if (key === 'all') {
      setActiveFilters([])
      return
    }
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    )
  }

  const filteredLaundries = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = MOCK_LAUNDRIES.filter((l) => {
      if (q) {
        const hit =
          l.name.toLowerCase().includes(q) ||
          l.address.toLowerCase().includes(q) ||
          l.services.some((s) => s.name.toLowerCase().includes(q))
        if (!hit) return false
      }
      if (activeFilters.includes('open') && !l.isOpen) return false
      if (activeFilters.includes('free_pickup') && !l.freePickup) return false
      if (activeFilters.includes('express') && !hasExpressService(l)) return false
      return true
    })
    if (activeFilters.includes('cheapest')) {
      return [...list].sort((a, b) => getLowestPrice(a) - getLowestPrice(b))
    }
    return list
  }, [query, activeFilters])

  const latestActiveOrder = activeOrders[0] || null
  const activeStageLabel = latestActiveOrder
    ? ORDER_STAGES[latestActiveOrder.stageIndex]?.label
    : ''
  const activeProgressPct = latestActiveOrder
    ? Math.round(((latestActiveOrder.stageIndex + 1) / ORDER_STAGES.length) * 100)
    : 0

  return (
    <div>
      {/* Mobile Forest Slate Header */}
      <header className="md:hidden bg-cl-sidebar text-cl-sidebar-ink px-4 pt-4 pb-6 rounded-b-2xl border-b border-cl-sidebar-border">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('S10')}
            className="min-w-0 flex-1 min-h-[44px] flex items-center gap-2 px-3 py-2 rounded-lg bg-cl-sidebar-sub border border-cl-sidebar-border text-left cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-cl-sidebar-muted shrink-0" strokeWidth={1.5} />
            <span className="text-xs font-medium truncate">{formatShortAddress(primaryAddress)}</span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <ThemeToggle variant="pill" surface="sidebar" />
            <button
              type="button"
              onClick={() => navigate('S13')}
              className="relative min-w-[44px] min-h-[44px] rounded-full bg-cl-sidebar-sub border border-cl-sidebar-border flex items-center justify-center cursor-pointer"
              aria-label="Buka Pusat Notifikasi"
            >
              <Bell className="w-4 h-4 text-cl-sidebar-soft" strokeWidth={1.5} />
              {unreadNotifCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-md bg-cl-accent text-cl-on-accent font-mono text-[10px] font-medium flex items-center justify-center tabular-nums">
                  {unreadNotifCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('S16')}
              className="min-w-[44px] min-h-[44px] rounded-full bg-cl-sidebar-sub border border-cl-sidebar-border flex items-center justify-center cursor-pointer"
              aria-label="Buka Profil Mahasiswa"
            >
              <User className="w-4 h-4 text-cl-sidebar-soft" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <h1 className="mt-4 text-xl font-semibold leading-snug">
          Mitra Laundry Sekitar Kos
        </h1>
        <p className="text-xs text-cl-sidebar-soft mt-1">
          Sekitar {primaryAddress?.area} dengan tarif transparan per kg
        </p>
      </header>

      <div className="p-4 md:p-8 space-y-5">
        {/* Desktop Header */}
        <div className="hidden md:flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-cl-ink">
              Mitra Laundry Sekitar Kos
            </h1>
            <p className="text-sm text-cl-muted mt-1">
              Menampilkan gerai aktif di sekitar {primaryAddress?.area} ({formatShortAddress(primaryAddress)})
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('S13')}
              className="min-h-[44px] flex items-center gap-2 px-4 py-2 rounded-lg bg-cl-surface border border-cl-border hover:bg-cl-tint text-sm font-medium text-cl-ink cursor-pointer"
            >
              <Bell className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
              <span>
                Notifikasi <span className="font-mono tabular-nums text-cl-muted">({unreadNotifCount})</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigate('S07')}
              className="min-h-[44px] flex items-center gap-2 px-4 py-2 rounded-lg bg-cl-tint hover:bg-cl-tint-hover border border-cl-border text-sm font-medium text-cl-ink cursor-pointer"
            >
              <Tag className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
              <span>Voucher Mahasiswa</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Strip */}
        <div className="space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-cl-muted absolute left-4 top-1/2 -translate-y-1/2"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari gerai atau layanan"
              aria-label="Cari mitra laundry"
              className="w-full min-h-[44px] pl-11 pr-4 py-2 rounded-xl bg-cl-surface border border-cl-border text-sm text-cl-ink placeholder:text-cl-muted"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {FILTERS.map((f) => {
              const active =
                f.key === 'all' ? activeFilters.length === 0 : activeFilters.includes(f.key)
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => toggleFilter(f.key)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap border cursor-pointer ${
                    active
                      ? 'bg-cl-accent text-cl-on-accent border-cl-accent'
                      : 'bg-cl-surface text-cl-ink border-cl-border hover:bg-cl-tint'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Order Signature Route Strip & Promo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {latestActiveOrder && (
            <div className="lg:col-span-7 bg-cl-sidebar text-cl-sidebar-ink rounded-xl p-4 border border-cl-sidebar-border flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-cl-sidebar-sub border border-cl-sidebar-border flex items-center justify-center shrink-0">
                    <PackageSearch className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-cl-sidebar-muted">
                      <span className="w-2 h-2 rounded-full bg-[#34D399] shrink-0" aria-hidden="true" />
                      <span className="font-mono tabular-nums">{latestActiveOrder.id}</span>
                      <span>• {activeStageLabel}</span>
                    </div>
                    <p className="text-sm font-semibold truncate mt-1">
                      {latestActiveOrder.laundryName}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('S09')}
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-cl-surface text-cl-ink hover:bg-cl-tint border border-cl-border text-xs font-medium shrink-0 cursor-pointer"
                >
                  Lacak
                </button>
              </div>
              <div className="h-0.5 w-full bg-cl-sidebar-border overflow-hidden rounded-full" aria-hidden="true">
                <div
                  className="h-full bg-cl-accent"
                  style={{ width: `${activeProgressPct}%` }}
                />
              </div>
            </div>
          )}

          <div
            className={`${
              latestActiveOrder ? 'lg:col-span-5' : 'lg:col-span-12'
            } bg-cl-tint rounded-xl p-4 border border-cl-border flex items-center justify-between gap-3`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-cl-surface border border-cl-border flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-cl-ink truncate">
                  Kupon <span className="font-mono">GRATISJEMPUT</span> Rp 5.000
                </p>
                <p className="text-xs text-cl-muted truncate">Potongan biaya jemput antar kos</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('S07')}
              className="min-h-[44px] px-3 py-2 rounded-lg bg-cl-surface hover:bg-cl-muted-surface border border-cl-border text-cl-ink text-xs font-medium shrink-0 cursor-pointer"
            >
              Pakai
            </button>
          </div>
        </div>

        {/* Partner Grid or Empty State */}
        {filteredLaundries.length === 0 ? (
          <div className="bg-cl-surface rounded-xl p-8 border border-cl-border text-center space-y-3">
            <p className="text-base font-semibold text-cl-ink">
              Tidak ada mitra laundry yang cocok dengan pencarian Anda
            </p>
            <p className="text-sm text-cl-muted">
              Coba kata kunci lain atau kembalikan filter untuk melihat semua gerai di {primaryAddress?.area}.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setFilter('all')
              }}
              className="min-h-[44px] px-5 py-2 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
            >
              Reset Pencarian & Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredLaundries.map((l) => {
              const lowest = getLowestPrice(l)
              return (
                <article
                  key={l.id}
                  className="bg-cl-surface rounded-xl border border-cl-border overflow-hidden shadow-[0_1px_2px_rgba(28,25,23,0.05)] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-40 bg-cl-tint">
                      <img
                        src={l.image}
                        alt={l.imageAlt}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span
                          className={`px-2 py-1 rounded-md text-xs font-medium ${
                            l.isOpen
                              ? 'bg-[#1B3B36]/95 text-white'
                              : 'bg-rose-800/95 text-white'
                          }`}
                        >
                          {l.isOpen ? 'Buka' : 'Tutup'}
                        </span>
                        <span className="px-2 py-1 rounded-md bg-cl-surface/95 text-cl-ink font-mono text-xs font-medium tabular-nums inline-flex items-center gap-1 border border-cl-border/60">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" strokeWidth={1.5} />
                          {l.rating}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-base font-semibold text-cl-ink leading-snug">
                          {l.name}
                        </h2>
                        <span className="px-2 py-1 rounded-md bg-cl-muted-surface text-cl-muted font-mono text-xs tabular-nums shrink-0">
                          {l.distanceKm} km
                        </span>
                      </div>

                      <p className="text-xs text-cl-muted truncate">{l.address}</p>

                      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-cl-muted">
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Clock className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
                          {l.openHours}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-cl-ink">
                          <Truck className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
                          {l.freePickup ? 'Gratis Jemput' : `Jemput ${formatRupiah(l.pickupFee)}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-3 border-t border-cl-divider flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-cl-muted">Mulai dari</p>
                      <p className="text-base font-semibold text-cl-ink font-mono tabular-nums">
                        {formatRupiah(lowest)}
                        <span className="text-xs font-normal text-cl-muted">/kg</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openDetail(l.id)}
                        className="min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface hover:bg-cl-muted-surface text-xs font-medium text-cl-ink cursor-pointer"
                      >
                        Detail
                      </button>
                      <button
                        type="button"
                        onClick={() => openCheckout(l.id)}
                        className="min-h-[44px] px-3 py-2 rounded-lg bg-cl-cta-ink hover:bg-cl-cta-ink-hover text-cl-on-cta-ink text-xs font-medium cursor-pointer"
                      >
                        Pesan Cepat
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
