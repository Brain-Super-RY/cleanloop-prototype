import {
  Bell,
  ChevronRight,
  HelpCircle,
  LogOut,
  MapPin,
  SunMoon,
  Tag,
  User,
  Wallet,
} from 'lucide-react'
import { ThemeToggle } from '../components/ThemeToggle'
import { usePrototype } from '../context/PrototypeContext'

export function ProfilePage() {
  const {
    state,
    primaryAddress,
    formatShortAddress,
    activeOrders,
    pastOrders,
    navigate,
    updateFavoritePayment,
    requestLogout,
    showToast,
  } = usePrototype()

  const menuItems = [
    {
      label: 'Kelola Alamat Kos',
      desc: formatShortAddress(primaryAddress),
      Icon: MapPin,
      action: () => navigate('S10'),
    },
    {
      label: 'Pusat Notifikasi & Pengingat',
      desc: `${state.notifications.filter((n) => n.unread).length} belum dibaca`,
      Icon: Bell,
      action: () => navigate('S13'),
    },
    {
      label: 'Voucher & Promo Mahasiswa',
      desc: 'Lihat kode kupon aktif',
      Icon: Tag,
      action: () => navigate('S07'),
    },
    {
      label: 'Bantuan & Panduan IMK CleanLoop',
      desc: 'Tanya seputar penjemputan atau klaim cucian',
      Icon: HelpCircle,
      action: () =>
        showToast('Panduan cepat: gunakan menu Chat Kurir di halaman Lacak untuk kendala jemput', 'info'),
    },
  ]

  return (
    <div>
      {/* Mobile Forest Slate Header */}
      <header className="md:hidden bg-cl-sidebar text-cl-sidebar-ink px-4 pt-6 pb-8 rounded-b-2xl border-b border-cl-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-cl-sidebar-sub border border-cl-sidebar-border flex items-center justify-center shrink-0">
            <User className="w-5 h-5 text-cl-sidebar-soft" strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="text-lg font-semibold">{state.userProfile.name}</h1>
            <p className="text-xs text-cl-sidebar-soft">{state.userProfile.email}</p>
            <span className="inline-block mt-1 px-2 py-1 rounded-md bg-cl-sidebar-sub border border-cl-sidebar-border text-xs font-medium text-cl-sidebar-muted">
              {state.userProfile.campus}
            </span>
          </div>
        </div>
      </header>

      <div className="p-4 md:p-8 space-y-6">
        <div className="hidden md:block">
          <h1 className="text-2xl font-semibold text-cl-ink">Profil & Akun Mahasiswa</h1>
          <p className="text-sm text-cl-muted mt-1">
            Kelola alamat kos, metode pembayaran favorit, dan tema tampilan
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Identity Card */}
          <section className="lg:col-span-5 bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-5">
            <div className="hidden md:flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-cl-sidebar flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-cl-sidebar-soft" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-cl-ink">{state.userProfile.name}</h2>
                <p className="text-xs text-cl-muted">{state.userProfile.email}</p>
                <span className="inline-block mt-1 px-2 py-1 rounded-md bg-cl-tint text-xs font-medium text-cl-ink">
                  {state.userProfile.campus}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-cl-muted-surface border border-cl-border">
                <p className="text-lg font-semibold text-cl-accent-ink font-mono tabular-nums">
                  {activeOrders.length}
                </p>
                <p className="text-xs font-medium text-cl-muted">Aktif</p>
              </div>
              <div className="p-3 rounded-xl bg-cl-muted-surface border border-cl-border">
                <p className="text-lg font-semibold text-cl-ink font-mono tabular-nums">
                  {pastOrders.length}
                </p>
                <p className="text-xs font-medium text-cl-muted">Riwayat</p>
              </div>
              <div className="p-3 rounded-xl bg-cl-muted-surface border border-cl-border">
                <p className="text-lg font-semibold text-cl-ink font-mono tabular-nums">3</p>
                <p className="text-xs font-medium text-cl-muted">Voucher</p>
              </div>
            </div>

            <div className="pt-3 border-t border-cl-divider">
              <p className="text-xs font-semibold text-cl-ink mb-2 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-cl-muted" strokeWidth={1.5} /> Metode Bayar Favorit
              </p>
              <div className="grid grid-cols-2 gap-2">
                {['QRIS', 'COD Tunai'].map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => updateFavoritePayment(pm)}
                    className={`min-h-[44px] rounded-lg border text-xs font-medium cursor-pointer ${
                      state.userProfile.favoritePayment === pm
                        ? 'bg-cl-accent text-cl-on-accent border-cl-accent'
                        : 'bg-cl-muted-surface text-cl-ink border-cl-border'
                    }`}
                  >
                    {pm}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-cl-divider">
              <p className="text-xs font-semibold text-cl-ink mb-2 flex items-center gap-2">
                <SunMoon className="w-4 h-4 text-cl-muted" strokeWidth={1.5} /> Tema Tampilan
              </p>
              <ThemeToggle variant="segmented" surface="card" />
            </div>
          </section>

          {/* Right Menu List & Logout */}
          <section className="lg:col-span-7 space-y-4">
            <div className="bg-cl-surface rounded-2xl border border-cl-border divide-y divide-cl-divider overflow-hidden">
              {menuItems.map((m) => {
                const Icon = m.Icon
                return (
                  <button
                    key={m.label}
                    type="button"
                    onClick={m.action}
                    className="w-full min-h-[64px] p-4 md:p-5 flex items-center justify-between gap-3 hover:bg-cl-muted-surface text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-cl-muted-surface border border-cl-border text-cl-muted flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-cl-ink">{m.label}</p>
                        <p className="text-xs text-cl-muted">{m.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-cl-muted shrink-0" strokeWidth={1.5} />
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={requestLogout}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-cl-danger-bg hover:bg-cl-danger-bg-hover border border-cl-danger-border text-cl-danger-ink text-sm font-medium cursor-pointer"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.5} />
              <span>Keluar dari Akun Mahasiswa</span>
            </button>
          </section>
        </div>
      </div>
    </div>
  )
}
