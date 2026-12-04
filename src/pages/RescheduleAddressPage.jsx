import { useState } from 'react'
import { ArrowLeft, Check, MapPin, Plus } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { CAMPUS_AREAS, PICKUP_SLOTS } from '../data/mockLaundries'

export function RescheduleAddressPage() {
  const {
    state,
    activeOrders,
    goBack,
    rescheduleOrder,
    addOrSelectAddress,
  } = usePrototype()

  const activeOrder =
    state.orders.find((o) => o.id === state.selectedOrderId && o.status === 'active') ||
    activeOrders[0]

  const [slot, setSlot] = useState(activeOrder?.pickupSlot || PICKUP_SLOTS[0])
  const [newLabel, setNewLabel] = useState('')
  const [newArea, setNewArea] = useState('UNSIKA Timur')
  const [newStreet, setNewStreet] = useState('')
  const [newRoom, setNewRoom] = useState('')
  const [addrError, setAddrError] = useState('')

  const handleAddAddress = (e) => {
    e.preventDefault()
    if (newLabel.trim().length < 3 || newStreet.trim().length < 5) {
      setAddrError('Isi nama kos minimal 3 huruf dan alamat jalan lengkap.')
      return
    }
    setAddrError('')
    addOrSelectAddress({
      label: newLabel.trim(),
      area: newArea,
      street: newStreet.trim(),
      room: newRoom.trim(),
      landmark: '',
    })
    setNewLabel('')
    setNewStreet('')
    setNewRoom('')
  }

  return (
    <div className="p-4 md:p-8 space-y-5 max-w-5xl mx-auto">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => goBack('S09')}
          className="min-w-[44px] min-h-[44px] rounded-lg bg-cl-surface border border-cl-border hover:bg-cl-tint flex items-center justify-center cursor-pointer"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
        </button>
        <div>
          <p className="text-xs font-medium text-cl-muted">Pengaturan Penjemputan & Lokasi</p>
          <h1 className="text-xl md:text-2xl font-semibold text-cl-ink">
            Ubah Jadwal Jemput & Kelola Alamat Kos
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Reschedule Slot */}
        <section className="lg:col-span-6 bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-4">
          <h2 className="text-base font-semibold text-cl-ink">
            Ubah Slot Jemput{' '}
            {activeOrder ? <span className="font-mono tabular-nums">({activeOrder.id})</span> : ''}
          </h2>
          <div className="space-y-2">
            {PICKUP_SLOTS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlot(s)}
                className={`w-full min-h-[44px] px-4 py-2 rounded-lg border text-left text-xs md:text-sm font-medium cursor-pointer ${
                  slot === s
                    ? 'bg-cl-accent text-cl-on-accent border-cl-accent'
                    : 'bg-cl-muted-surface text-cl-ink border-cl-border hover:bg-cl-tint'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {activeOrder ? (
            <button
              type="button"
              onClick={() => rescheduleOrder(activeOrder.id, slot)}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
            >
              <Check className="w-4 h-4" strokeWidth={1.5} />
              <span>Simpan Perubahan Slot Jemput</span>
            </button>
          ) : (
            <p className="text-xs text-cl-muted">
              Tidak ada pesanan berstatus aktif untuk dijadwal ulang
            </p>
          )}
        </section>

        {/* Right: Saved Kos Addresses */}
        <section className="lg:col-span-6 bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-4">
          <h2 className="text-base font-semibold text-cl-ink">Daftar Alamat Kos Tersimpan</h2>
          <div className="space-y-3">
            {state.addresses.map((addr) => {
              const active = addr.id === state.primaryAddressId
              return (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => addOrSelectAddress(addr.id)}
                  className={`w-full text-left p-4 rounded-xl border flex items-start justify-between gap-3 cursor-pointer ${
                    active
                      ? 'bg-cl-tint border-cl-accent ring-1 ring-cl-accent'
                      : 'bg-cl-muted-surface border-cl-border hover:bg-cl-tint'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-cl-muted shrink-0 mt-1" strokeWidth={1.5} />
                    <div>
                      <p className="text-sm font-semibold text-cl-ink">{addr.label}</p>
                      <p className="text-xs text-cl-muted mt-1">
                        {addr.street} {addr.room ? `• ${addr.room}` : ''}
                      </p>
                    </div>
                  </div>
                  {active && (
                    <span className="px-2 py-1 rounded-md bg-cl-sidebar text-cl-sidebar-ink text-xs font-medium shrink-0">
                      Utama
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <form onSubmit={handleAddAddress} className="pt-4 border-t border-cl-divider space-y-3">
            <p className="text-sm font-semibold text-cl-ink">Tambah Alamat Kos Baru</p>
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Nama kos (mis. Kos Anggrek)"
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink placeholder:text-cl-muted text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={newArea}
                onChange={(e) => setNewArea(e.target.value)}
                aria-label="Area Kampus"
                className="min-h-[44px] px-3 py-2 rounded-lg border border-cl-border text-sm bg-cl-surface text-cl-ink"
              >
                {CAMPUS_AREAS.map((a) => (
                  <option key={a.id} value={a.label}>
                    {a.label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={newRoom}
                onChange={(e) => setNewRoom(e.target.value)}
                placeholder="No. Kamar"
                className="min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink placeholder:text-cl-muted text-sm"
              />
            </div>
            <input
              type="text"
              value={newStreet}
              onChange={(e) => setNewStreet(e.target.value)}
              placeholder="Alamat jalan lengkap"
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink placeholder:text-cl-muted text-sm"
            />
            {addrError && <p className="text-xs font-medium text-cl-danger-ink">{addrError}</p>}
            <button
              type="submit"
              className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-cl-sidebar hover:bg-cl-sidebar-sub border border-cl-sidebar-border text-cl-sidebar-ink text-xs font-medium cursor-pointer"
            >
              <Plus className="w-4 h-4 text-cl-sidebar-soft" strokeWidth={1.5} />
              <span>Simpan & Jadikan Alamat Utama</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}
