import { BellRing, CalendarClock, Zap } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { MOCK_LAUNDRIES } from '../data/mockLaundries'

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']
const TIMES = ['07:00', '17:00', '19:00', '20:30']

export function ReminderPage() {
  const { state, updateReminder, setSimulatedReminderBanner, orderFromReminder, showToast } =
    usePrototype()
  const rem = state.reminder
  const favLaundry = MOCK_LAUNDRIES.find((l) => l.id === rem.laundryId) || MOCK_LAUNDRIES[0]

  return (
    <div className="p-4 md:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold text-cl-ink">
            Pengingat Jadwal Cuci Mingguan
          </h1>
          <p className="text-sm text-cl-muted mt-1">
            Atur pengingat rutin agar stok pakaian kuliah tetap siap saat minggu praktikum padat
          </p>
        </div>
        <span
          className={`px-3 py-1.5 rounded-full border text-xs font-medium ${
            rem.enabled
              ? 'bg-cl-tint border-cl-accent text-cl-accent-ink'
              : 'bg-cl-muted-surface border-cl-border text-cl-muted'
          }`}
        >
          {rem.enabled ? `Aktif: ${rem.day}, ${rem.time} WIB` : 'Pengingat Dijeda'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-5">
          <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-cl-muted-surface border border-cl-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cl-sidebar text-cl-sidebar-ink flex items-center justify-center shrink-0">
                <CalendarClock className="w-4 h-4 text-cl-sidebar-soft" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-sm font-semibold text-cl-ink">Aktifkan Pengingat Rutin</p>
                <p className="text-xs text-cl-muted">Kirim notifikasi terjadwal setiap minggu</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={rem.enabled}
              onClick={() => {
                updateReminder({ enabled: !rem.enabled })
                showToast(
                  !rem.enabled ? 'Pengingat mingguan diaktifkan.' : 'Pengingat mingguan dijeda.',
                  'info'
                )
              }}
              className={`min-w-[64px] min-h-[40px] px-3 rounded-lg font-mono text-xs font-medium cursor-pointer border ${
                rem.enabled
                  ? 'bg-cl-accent text-cl-on-accent border-cl-accent'
                  : 'bg-cl-surface text-cl-ink border-cl-border'
              }`}
            >
              {rem.enabled ? 'ON' : 'OFF'}
            </button>
          </div>

          <div>
            <p className="text-sm font-semibold text-cl-ink mb-2">Hari Cuci Mingguan</p>
            <div className="flex flex-wrap gap-2">
              {DAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => updateReminder({ day: d })}
                  className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                    rem.day === d
                      ? 'bg-cl-accent text-cl-on-accent border-cl-accent'
                      : 'bg-cl-muted-surface text-cl-ink border-cl-border hover:bg-cl-tint'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-cl-ink mb-2">Jam Notifikasi</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TIMES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => updateReminder({ time: t })}
                  className={`min-h-[44px] px-3 py-2 rounded-lg border font-mono text-xs font-medium tabular-nums cursor-pointer ${
                    rem.time === t
                      ? 'bg-cl-accent text-cl-on-accent border-cl-accent'
                      : 'bg-cl-muted-surface text-cl-ink border-cl-border hover:bg-cl-tint'
                  }`}
                >
                  {t} WIB
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="rem-laundry" className="block text-xs font-medium text-cl-ink mb-2">
                Mitra Laundry Favorit
              </label>
              <select
                id="rem-laundry"
                value={rem.laundryId}
                onChange={(e) => updateReminder({ laundryId: e.target.value })}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink text-sm font-medium"
              >
                {MOCK_LAUNDRIES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="rem-weight" className="block text-xs font-medium text-cl-ink mb-2">
                Perkiraan Berat Default (kg)
              </label>
              <input
                id="rem-weight"
                type="number"
                min={2}
                max={15}
                value={rem.weightKg}
                onChange={(e) => updateReminder({ weightKg: Math.max(2, Number(e.target.value) || 2) })}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink font-mono text-sm font-medium tabular-nums"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSimulatedReminderBanner(true)
              showToast(`Pengingat disimpan (${rem.day}, ${rem.time} WIB) dan notifikasi uji dikirim`)
            }}
            className="w-full min-h-[48px] flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
          >
            <BellRing className="w-4 h-4" strokeWidth={1.5} />
            <span>Simpan & Uji Notifikasi Pengingat Sekarang</span>
          </button>
        </div>

        {/* Right: Deep Forest Slate Banner Preview */}
        <aside className="lg:col-span-5 bg-cl-sidebar text-cl-sidebar-ink rounded-2xl p-6 border border-cl-sidebar-border space-y-4">
          <span className="inline-block px-3 py-1 rounded-md bg-cl-sidebar-sub border border-cl-sidebar-border text-xs font-medium text-cl-sidebar-muted">
            Pratinjau Banner Notifikasi
          </span>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-cl-sidebar-sub border border-cl-sidebar-border flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-base font-semibold">
                Jadwal cuci: setiap {rem.day}, {rem.time} WIB
              </h2>
              <p className="text-xs text-cl-sidebar-soft mt-1 leading-relaxed">
                Langsung jadwalkan penjemputan di {favLaundry.name} (
                <span className="font-mono tabular-nums">{rem.weightKg} kg</span>) tanpa mengisi alamat ulang.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={orderFromReminder}
            className="w-full min-h-[44px] px-4 py-2 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-xs font-medium cursor-pointer"
          >
            Pesan Sekarang (1-Klik)
          </button>
        </aside>
      </div>
    </div>
  )
}
