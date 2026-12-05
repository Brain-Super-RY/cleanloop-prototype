import {
  Bell,
  CalendarClock,
  ChevronRight,
  History,
  Home,
  MapPin,
  PackageSearch,
  User,
  Zap,
} from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { BrandMark } from './BrandMark'
import { ThemeToggle } from './ThemeToggle'

const STANDALONE_SCREENS = new Set(['S01', 'S02', 'S03'])

function getNavTabForScreen(screen) {
  if (['S09', 'S10', 'S11', 'S12'].includes(screen)) return 'S09'
  if (screen === 'S14') return 'S14'
  if (screen === 'S15') return 'S15'
  if (screen === 'S13') return 'S13'
  if (screen === 'S16') return 'S16'
  return 'S04'
}

export function LayoutShell({ children }) {
  const {
    state,
    primaryAddress,
    formatShortAddress,
    activeOrders,
    unreadNotifCount,
    navigate,
    simulatedReminderBanner,
    setSimulatedReminderBanner,
    orderFromReminder,
  } = usePrototype()

  if (STANDALONE_SCREENS.has(state.screen)) {
    return (
      <div className="min-h-screen bg-cl-canvas text-cl-ink relative">
        <div className="fixed top-4 right-4 z-40">
          <ThemeToggle variant="icon" surface="card" />
        </div>
        {children}
      </div>
    )
  }

  const activeNav = getNavTabForScreen(state.screen)

  const sidebarItems = [
    { id: 'S04', label: 'Beranda', Icon: Home, badge: null },
    { id: 'S09', label: 'Lacak', Icon: PackageSearch, badge: activeOrders.length || null },
    { id: 'S14', label: 'Jadwal', Icon: CalendarClock, badge: null },
    { id: 'S15', label: 'Riwayat', Icon: History, badge: null },
    { id: 'S13', label: 'Notifikasi', Icon: Bell, badge: unreadNotifCount || null },
    { id: 'S16', label: 'Profil', Icon: User, badge: null },
  ]

  const mobileTabs = [
    { id: 'S04', label: 'Beranda', Icon: Home, badge: null },
    { id: 'S09', label: 'Lacak', Icon: PackageSearch, badge: activeOrders.length || null },
    { id: 'S14', label: 'Jadwal', Icon: CalendarClock, badge: null },
    { id: 'S15', label: 'Riwayat', Icon: History, badge: null },
  ]

  return (
    <div className="min-h-screen bg-cl-canvas text-cl-ink flex flex-col md:flex-row">
      {/* Desktop Deep Forest Left Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 md:shrink-0 md:sticky md:top-0 md:h-screen bg-cl-sidebar text-cl-sidebar-ink p-4 justify-between border-r border-cl-sidebar-border">
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => navigate('S04')}
            className="flex items-center gap-3 px-2 pt-1 text-left cursor-pointer w-full"
          >
            <BrandMark size={36} />
            <div>
              <p className="text-base font-semibold text-cl-sidebar-ink leading-tight">CleanLoop</p>
              <p className="text-xs font-normal text-cl-sidebar-muted">Laundry Mahasiswa</p>
            </div>
          </button>

          <nav className="space-y-1" aria-label="Navigasi Utama Desktop">
            {sidebarItems.map((item) => {
              const isActive = activeNav === item.id
              const Icon = item.Icon
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`w-full min-h-[44px] flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium border cursor-pointer ${
                    isActive
                      ? 'bg-cl-sidebar-sub text-cl-sidebar-ink border-cl-sidebar-active-border shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                      : 'text-cl-sidebar-soft border-transparent hover:bg-cl-sidebar-sub/70 hover:text-cl-sidebar-ink'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-cl-sidebar-ink' : 'text-cl-sidebar-muted'
                      }`}
                      strokeWidth={1.5}
                    />
                    <span>{item.label}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    {item.badge ? (
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${
                          isActive ? 'text-cl-sidebar-soft' : 'text-cl-sidebar-muted'
                        }`}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
                    )}
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="space-y-3">
          <ThemeToggle variant="segmented" surface="sidebar" />

          <button
            type="button"
            onClick={() => navigate('S10')}
            className="w-full text-left bg-cl-sidebar-sub hover:bg-cl-sidebar-hover rounded-xl p-3 border border-cl-sidebar-border cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs font-medium text-cl-sidebar-muted">
                <MapPin className="w-4 h-4 text-cl-sidebar-muted shrink-0" strokeWidth={1.5} />
                Lokasi kos aktif
              </span>
              <ChevronRight className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
            </div>
            <p className="mt-2 text-xs font-medium text-cl-sidebar-ink truncate">
              {formatShortAddress(primaryAddress)}
            </p>
            <p className="text-xs text-cl-sidebar-muted truncate">{primaryAddress?.area}</p>
          </button>

          <button
            type="button"
            onClick={() => navigate('S14')}
            className="w-full text-left bg-cl-sidebar-sub hover:bg-cl-sidebar-hover rounded-xl p-3 border border-cl-sidebar-border cursor-pointer"
          >
            <p className="text-xs font-medium text-cl-sidebar-muted">Pengingat rutin</p>
            <p className="mt-1 text-xs font-medium text-cl-sidebar-ink">
              {state.reminder.enabled
                ? `Setiap ${state.reminder.day}, ${state.reminder.time} WIB`
                : 'Belum diaktifkan'}
            </p>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col pb-28 md:pb-10">
        {state.screen !== 'S04' && (
          <div className="md:hidden flex items-center justify-between gap-2 px-4 py-2.5 bg-cl-surface border-b border-cl-border">
            <button
              type="button"
              onClick={() => navigate('S04')}
              className="flex items-center gap-2 text-left cursor-pointer"
            >
              <BrandMark size={26} />
              <span className="text-sm font-semibold text-cl-ink">CleanLoop</span>
            </button>
            <div className="flex items-center gap-2">
              <ThemeToggle variant="pill" surface="card" />
              <button
                type="button"
                onClick={() => navigate('S16')}
                aria-label="Buka Profil Mahasiswa"
                className={`min-w-[40px] min-h-[40px] rounded-full border flex items-center justify-center cursor-pointer ${
                  activeNav === 'S16'
                    ? 'bg-cl-tint border-cl-accent text-cl-accent-ink'
                    : 'bg-cl-surface border-cl-border text-cl-ink hover:bg-cl-tint'
                }`}
              >
                <User className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}
        {simulatedReminderBanner && (
          <div className="px-4 pt-4 max-w-6xl w-full mx-auto">
            <div className="bg-cl-sidebar text-cl-sidebar-ink rounded-xl p-4 border border-cl-sidebar-border shadow-[0_8px_24px_rgba(28,25,23,0.08)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 animate-slide-down">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-cl-sidebar-sub border border-cl-sidebar-border flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold">
                    Jadwal cuci mingguan ({state.reminder.day}, {state.reminder.time} WIB)
                  </p>
                  <p className="text-xs text-cl-sidebar-soft mt-1">
                    Pesan paket favorit{' '}
                    <span className="font-mono tabular-nums">{state.reminder.weightKg} kg</span> dalam 1 klik dengan alamat kos tersimpan.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSimulatedReminderBanner(false)}
                  className="min-h-[44px] px-3 py-2 rounded-lg bg-cl-sidebar-sub hover:bg-cl-sidebar-hover border border-cl-sidebar-border text-xs font-medium text-cl-sidebar-ink cursor-pointer"
                >
                  Nanti
                </button>
                <button
                  type="button"
                  onClick={orderFromReminder}
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-xs font-medium text-cl-on-accent cursor-pointer"
                >
                  Pesan Sekarang (1-Klik)
                </button>
              </div>
            </div>
          </div>
        )}

        <main className="flex-1 w-full max-w-6xl mx-auto">{children}</main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-cl-surface border-t border-cl-border px-2 py-2 flex items-center justify-around"
        aria-label="Navigasi Bawah Mobile"
      >
        {mobileTabs.map((tab) => {
          const isActive = activeNav === tab.id
          const Icon = tab.Icon
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate(tab.id)}
              className={`relative min-h-[48px] flex-1 flex flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium cursor-pointer ${
                isActive ? 'text-cl-accent-ink' : 'text-cl-muted hover:text-cl-ink'
              }`}
            >
              <span
                className={`px-3 py-1 rounded-md ${
                  isActive ? 'bg-cl-tint' : ''
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isActive ? 'text-cl-accent-ink' : 'text-cl-muted'}`}
                  strokeWidth={1.5}
                />
              </span>
              <span>{tab.label}</span>
              {tab.badge ? (
                <span
                  title={`${tab.badge} pesanan aktif`}
                  className="absolute top-1 right-3 min-w-[16px] h-4 px-1 rounded-md bg-cl-sidebar text-cl-sidebar-ink font-mono text-[10px] font-medium flex items-center justify-center tabular-nums"
                >
                  {tab.badge}
                </span>
              ) : null}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
