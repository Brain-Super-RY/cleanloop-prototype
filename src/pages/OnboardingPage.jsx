import { ArrowRight, BellRing, CheckCircle2, ShieldCheck, Truck } from 'lucide-react'
import { BrandMark } from '../components/BrandMark'
import { usePrototype } from '../context/PrototypeContext'
import { APP_IMAGES } from '../data/mockLaundries'

export function OnboardingPage() {
  const { navigate, loginUser } = usePrototype()

  const highlights = [
    {
      Icon: Truck,
      title: 'Gratis jemput ke pintu kos',
      desc: 'Pilih slot jam penjemputan saat Anda berada di kamar kos',
    },
    {
      Icon: CheckCircle2,
      title: 'Lacak 5 tahap & Nota Digital',
      desc: 'Pantau cucian secara langsung tanpa menunggu balasan chat',
    },
    {
      Icon: BellRing,
      title: 'Pengingat mingguan & 1-klik ulang',
      desc: 'Jadwal cuci teratur agar stok pakaian kuliah selalu siap',
    },
  ]

  return (
    <div className="min-h-screen bg-cl-canvas flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl bg-cl-surface rounded-2xl border border-cl-border shadow-[0_1px_2px_rgba(28,25,23,0.05)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Visual Panel */}
        <div className="md:col-span-6 bg-cl-sidebar text-cl-sidebar-ink p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="flex items-center gap-3">
            <BrandMark size={36} />
            <div>
              <p className="text-lg font-semibold text-cl-sidebar-ink leading-tight">CleanLoop</p>
              <p className="text-xs text-cl-sidebar-muted">Laundry Mahasiswa Kos UNSIKA</p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-cl-sidebar-border bg-cl-sidebar-sub">
            <img
              src={APP_IMAGES.heroOnboarding.src}
              alt={APP_IMAGES.heroOnboarding.alt}
              className="w-full h-56 md:h-64 object-cover"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-cl-sidebar-soft">
            <ShieldCheck className="w-4 h-4 text-cl-sidebar-muted shrink-0" strokeWidth={1.5} />
            <span>Tarif transparan per kg sejak awal dan nota digital tersimpan</span>
          </div>
        </div>

        {/* Right Welcome & CTA Panel */}
        <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-cl-ink leading-tight">
              Antar-jemput laundry kos dengan nota digital
            </h1>
            <p className="mt-3 text-sm text-cl-muted leading-relaxed">
              Bandingkan tarif gerai sekitar kampus UNSIKA, atur jam kurir jemput ke kamar kos, dan pantau setiap tahap cucian dari satu layar.
            </p>

            <div className="mt-6 space-y-3">
              {highlights.map((h) => {
                const Icon = h.Icon
                return (
                  <div
                    key={h.title}
                    className="flex items-start gap-3 p-3 rounded-xl bg-cl-muted-surface border border-cl-border"
                  >
                    <div className="w-9 h-9 rounded-lg bg-cl-sidebar text-cl-sidebar-ink flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-cl-sidebar-soft" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-cl-ink">{h.title}</p>
                      <p className="text-xs text-cl-muted mt-1">{h.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('S02')}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => loginUser({}, true)}
              className="w-full min-h-[44px] flex items-center justify-center px-4 py-2 rounded-lg border border-cl-border bg-cl-surface hover:bg-cl-muted-surface text-cl-ink text-sm font-medium cursor-pointer"
            >
              Sudah Punya Akun? Masuk Cepat Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
