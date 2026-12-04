import { useState } from 'react'
import { AlertCircle, ArrowLeft, Check, MapPin } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { APP_IMAGES, CAMPUS_AREAS } from '../data/mockLaundries'

export function AddressSetupPage() {
  const { primaryAddress, saveInitialAddress, navigate } = usePrototype()
  const [area, setArea] = useState(primaryAddress?.area || 'UNSIKA Timur')
  const [label, setLabel] = useState(primaryAddress?.label?.replace(' (Utama)', '') || 'Kos Putra Melati')
  const [street, setStreet] = useState(primaryAddress?.street || 'Jl. HS. Ronggowaluyo No. 14')
  const [room, setRoom] = useState(primaryAddress?.room || 'Lantai 2, Kamar 08')
  const [landmark, setLandmark] = useState(primaryAddress?.landmark || 'Pagar hitam samping warung mie')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (label.trim().length < 3 || street.trim().length < 5) {
      setError('Mohon isi nama kos minimal 3 huruf dan alamat jalan yang jelas untuk kurir.')
      return
    }
    setError('')
    saveInitialAddress({ label: `${label.trim()} (Utama)`, area, street, room, landmark })
  }

  return (
    <div className="min-h-screen bg-cl-canvas flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl bg-cl-surface rounded-2xl border border-cl-border shadow-[0_1px_2px_rgba(28,25,23,0.05)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 bg-cl-sidebar text-cl-sidebar-ink p-6 md:p-8 flex flex-col justify-between gap-5">
          <div>
            <button
              type="button"
              onClick={() => navigate('S02')}
              className="min-h-[44px] inline-flex items-center gap-2 text-xs font-medium text-cl-sidebar-soft hover:text-cl-sidebar-ink cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
              <span>Kembali ke Login</span>
            </button>
            <h1 className="mt-4 text-xl md:text-2xl font-semibold">Atur Lokasi Kos Awal</h1>
            <p className="mt-2 text-sm text-cl-sidebar-soft leading-relaxed">
              Lokasi kos dipakai untuk menampilkan jarak mitra akurat dan layanan gratis jemput-antar.
            </p>
          </div>

          <div className="rounded-xl overflow-hidden border border-cl-sidebar-border bg-cl-sidebar-sub">
            <img
              src={APP_IMAGES.campusMap.src}
              alt={APP_IMAGES.campusMap.alt}
              className="w-full h-52 object-cover"
            />
            <div className="p-3 bg-cl-sidebar-sub flex items-center gap-2 text-xs font-medium">
              <MapPin className="w-4 h-4 text-cl-sidebar-muted shrink-0" strokeWidth={1.5} />
              <span className="truncate">{label || 'Kos Anda'} • {area}</span>
            </div>
          </div>

          <p className="text-xs text-cl-sidebar-muted">
            6 gerai mitra tersedia dalam radius 0,3 km hingga 1,1 km dari kampus UNSIKA
          </p>
        </div>

        <form onSubmit={handleSubmit} className="md:col-span-7 p-6 md:p-8 space-y-4">
          <div>
            <p className="text-xs font-medium text-cl-ink mb-2">Pilih Area Kampus / Kos</p>
            <div className="grid grid-cols-3 gap-2">
              {CAMPUS_AREAS.map((a) => {
                const active = area === a.label
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setArea(a.label)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                      active
                        ? 'bg-cl-accent text-cl-on-accent border-cl-accent'
                        : 'bg-cl-muted-surface text-cl-ink border-cl-border hover:bg-cl-tint'
                    }`}
                  >
                    {a.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label htmlFor="kos-label" className="block text-xs font-medium text-cl-ink mb-2">
              Nama Kos / Kontrakan
            </label>
            <input
              id="kos-label"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink text-sm"
            />
          </div>

          <div>
            <label htmlFor="kos-street" className="block text-xs font-medium text-cl-ink mb-2">
              Alamat Jalan & Nomor Bangunan
            </label>
            <input
              id="kos-street"
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="kos-room" className="block text-xs font-medium text-cl-ink mb-2">
                Lantai & Nomor Kamar
              </label>
              <input
                id="kos-room"
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink text-sm"
              />
            </div>
            <div>
              <label htmlFor="kos-landmark" className="block text-xs font-medium text-cl-ink mb-2">
                Patokan Kurir
              </label>
              <input
                id="kos-landmark"
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink text-sm"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-cl-danger-bg border border-cl-danger-border flex items-center gap-2 text-xs font-medium text-cl-danger-ink">
              <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] mt-2 flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
          >
            <Check className="w-4 h-4" strokeWidth={1.5} />
            <span>Simpan sebagai Alamat Utama & Cari Laundry</span>
          </button>
        </form>
      </div>
    </div>
  )
}
