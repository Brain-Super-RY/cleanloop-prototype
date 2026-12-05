import {
  ArrowLeft,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  QrCode,
  Tag,
  Wallet,
} from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import {
  formatRupiah,
  PICKUP_SLOTS,
  QUICK_NOTE_CHIPS,
} from '../data/mockLaundries'

export function CheckoutPage() {
  const {
    state,
    primaryAddress,
    formatFullAddress,
    goBack,
    navigate,
    updateCheckoutDraft,
    computeCheckoutSummary,
    proceedToPayment,
    removeVoucher,
  } = usePrototype()

  const draft = state.checkoutDraft
  const { laundry, service, subtotal, pickupFee, discount, voucher, voucherWarning, totalPrice } =
    computeCheckoutSummary()

  const toggleNoteChip = (chipText) => {
    const parts = draft.notes
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    if (parts.includes(chipText)) {
      updateCheckoutDraft({ notes: parts.filter((p) => p !== chipText).join(', ') })
    } else {
      updateCheckoutDraft({ notes: [...parts, chipText].join(', ') })
    }
  }

  return (
    <div className="p-4 md:p-8 space-y-5">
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
          <p className="text-xs font-medium text-cl-muted">Quick Order Jemput-Antar</p>
          <h1 className="text-xl md:text-2xl font-semibold text-cl-ink">{laundry.name}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          {/* Paket Layanan */}
          <section className="bg-cl-surface rounded-xl p-5 border border-cl-border space-y-3">
            <h2 className="text-base font-semibold text-cl-ink">1. Pilih Paket Layanan</h2>
            <div className="space-y-2">
              {laundry.services.map((srv) => {
                const selected = draft.serviceKey === srv.key
                return (
                  <button
                    key={srv.key}
                    type="button"
                    onClick={() => updateCheckoutDraft({ serviceKey: srv.key })}
                    className={`w-full min-h-[52px] text-left p-3 rounded-lg border flex items-center justify-between gap-3 cursor-pointer ${
                      selected
                        ? 'bg-cl-tint border-cl-accent ring-1 ring-cl-accent'
                        : 'bg-cl-surface border-cl-border hover:bg-cl-muted-surface'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-cl-ink">{srv.name}</p>
                      <p className="text-xs text-cl-muted">{srv.etaLabel}</p>
                    </div>
                    <p className="text-sm font-semibold text-cl-ink font-mono tabular-nums">
                      {formatRupiah(srv.price)}/{srv.unit}
                    </p>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Estimasi Berat / Jumlah & Slot Jemput */}
          <section className="bg-cl-surface rounded-xl p-5 border border-cl-border space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-cl-ink">
                  2. Estimasi {service.unit === 'kg' ? 'Berat (kg)' : 'Jumlah Item'}
                </h2>
                <p className="text-xs text-cl-muted">
                  Minimal <span className="font-mono tabular-nums">{laundry.minOrderKg} {service.unit}</span> • Berat final disesuaikan saat timbang
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateCheckoutDraft({
                      quantity: Math.max(laundry.minOrderKg || 1, draft.quantity - 1),
                    })
                  }
                  className="min-w-[44px] min-h-[44px] rounded-lg bg-cl-muted-surface hover:bg-cl-tint border border-cl-border flex items-center justify-center cursor-pointer"
                  aria-label="Kurangi jumlah"
                >
                  <Minus className="w-4 h-4 text-cl-ink" strokeWidth={1.5} />
                </button>
                <span className="min-w-[52px] text-center text-base font-semibold text-cl-ink font-mono tabular-nums">
                  {draft.quantity} {service.unit}
                </span>
                <button
                  type="button"
                  onClick={() => updateCheckoutDraft({ quantity: draft.quantity + 1 })}
                  className="min-w-[44px] min-h-[44px] rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent flex items-center justify-center cursor-pointer"
                  aria-label="Tambah jumlah"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <span className="ml-2 px-2 py-1 rounded-md bg-cl-muted-surface border border-cl-border text-xs font-mono text-cl-muted tabular-nums">
                  Min. {laundry.minOrderKg || 1} {service.unit}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-cl-divider">
              <div className="flex items-center justify-between gap-2 mb-2">
                <p className="text-sm font-semibold text-cl-ink">3. Pilih Slot Jemput Kurir</p>
                {!laundry.isOpen && (
                  <span className="text-xs font-medium text-cl-danger-ink">
                    Gerai tutup hari ini — pilih slot besok
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PICKUP_SLOTS.map((slot) => {
                  const isTodaySlot = slot.startsWith('Hari ini')
                  const disabled = !laundry.isOpen && isTodaySlot
                  const active = draft.pickupSlot === slot && !disabled
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={disabled}
                      onClick={() => updateCheckoutDraft({ pickupSlot: slot })}
                      className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs font-medium text-left ${
                        disabled
                          ? 'bg-cl-muted-surface text-cl-muted border-cl-border opacity-55 cursor-not-allowed'
                          : active
                          ? 'bg-cl-accent text-cl-on-accent border-cl-accent cursor-pointer'
                          : 'bg-cl-muted-surface text-cl-ink border-cl-border hover:bg-cl-tint cursor-pointer'
                      }`}
                    >
                      {slot} {disabled ? '(Tutup)' : ''}
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Alamat Kos & Catatan */}
          <section className="bg-cl-surface rounded-xl p-5 border border-cl-border space-y-4">
            <div className="flex items-start justify-between gap-3 p-3 rounded-lg bg-cl-muted-surface border border-cl-border">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cl-muted shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <p className="text-xs font-medium text-cl-muted">Alamat Penjemputan</p>
                  <p className="text-sm font-semibold text-cl-ink">{formatFullAddress(primaryAddress)}</p>
                  {primaryAddress?.landmark && (
                    <p className="text-xs text-cl-muted mt-1">Patokan: {primaryAddress.landmark}</p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('S10')}
                className="min-h-[44px] px-3 py-2 rounded-lg bg-cl-surface border border-cl-border hover:bg-cl-tint text-xs font-medium text-cl-ink shrink-0 cursor-pointer"
              >
                Ubah
              </button>
            </div>

            <div>
              <label htmlFor="checkout-notes" className="block text-sm font-semibold text-cl-ink mb-2">
                4. Catatan Khusus Pakaian
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {QUICK_NOTE_CHIPS.map((c) => {
                  const active = draft.notes.includes(c)
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleNoteChip(c)}
                      className={`min-h-[40px] px-3 py-2 rounded-md border text-xs font-medium cursor-pointer ${
                        active
                          ? 'bg-cl-sidebar text-cl-sidebar-ink border-cl-sidebar'
                          : 'bg-cl-muted-surface text-cl-ink border-cl-border hover:bg-cl-tint'
                      }`}
                    >
                      {c}
                    </button>
                  )
                })}
              </div>
              <input
                id="checkout-notes"
                type="text"
                value={draft.notes}
                onChange={(e) => updateCheckoutDraft({ notes: e.target.value })}
                placeholder="Catatan khusus pakaian"
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink placeholder:text-cl-muted text-sm"
              />
            </div>
          </section>

          {/* Metode Bayar & Voucher */}
          <section className="bg-cl-surface rounded-xl p-5 border border-cl-border space-y-4">
            <div>
              <p className="text-sm font-semibold text-cl-ink mb-2">5. Kupon Promo Mahasiswa</p>
              <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-cl-tint border border-cl-border">
                <div className="flex items-center gap-2 min-w-0">
                  <Tag className="w-4 h-4 text-cl-muted shrink-0" strokeWidth={1.5} />
                  <span className="text-xs md:text-sm font-medium text-cl-ink truncate">
                    {voucher ? (
                      voucherWarning ? (
                        <>
                          Terpasang: <span className="font-mono">{voucher.code}</span> (Belum aktif)
                        </>
                      ) : (
                        <>
                          Terpasang: <span className="font-mono">{voucher.code}</span> (Hemat{' '}
                          <span className="font-mono tabular-nums">{formatRupiah(discount)}</span>)
                        </>
                      )
                    ) : (
                      'Pilih kupon GRATISJEMPUT atau MAHASISWA15'
                    )}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {voucher && (
                    <button
                      type="button"
                      onClick={removeVoucher}
                      className="min-h-[40px] px-3 py-1 rounded-md bg-cl-danger-bg text-xs font-medium text-cl-danger-ink border border-cl-danger-border cursor-pointer"
                    >
                      Lepas
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => navigate('S07')}
                    className="min-h-[40px] inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-cl-surface border border-cl-border text-xs font-medium text-cl-ink cursor-pointer"
                  >
                    <span>{voucher ? 'Ganti' : 'Pilih Voucher'}</span>
                    <ChevronRight className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
              {voucherWarning && (
                <p className="mt-2 text-xs font-medium text-cl-danger-ink">{voucherWarning}</p>
              )}
            </div>

            <div>
              <p className="text-sm font-semibold text-cl-ink mb-2">6. Metode Pembayaran</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'QRIS', title: 'QRIS / E-Wallet', desc: 'Bayar instan tanpa tunai', Icon: QrCode },
                  { id: 'COD Tunai', title: 'COD Tunai', desc: 'Bayar saat kurir jemput', Icon: Wallet },
                ].map((m) => {
                  const Icon = m.Icon
                  const active = draft.paymentMethod === m.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => updateCheckoutDraft({ paymentMethod: m.id })}
                      className={`min-h-[60px] p-3 rounded-lg border text-left flex items-center gap-3 cursor-pointer ${
                        active
                          ? 'bg-cl-tint border-cl-accent ring-1 ring-cl-accent'
                          : 'bg-cl-surface border-cl-border hover:bg-cl-muted-surface'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-cl-muted shrink-0" strokeWidth={1.5} />
                      <div>
                        <p className="text-xs md:text-sm font-medium text-cl-ink">{m.title}</p>
                        <p className="text-xs text-cl-muted">{m.desc}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-5 bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-4 lg:sticky lg:top-8 shadow-[0_1px_2px_rgba(28,25,23,0.05)]">
          <h2 className="text-lg font-semibold text-cl-ink">Ringkasan Nota Perkiraan</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-cl-muted">
              <span>
                {service.name} ({draft.quantity} {service.unit})
              </span>
              <span className="font-medium text-cl-ink font-mono tabular-nums">
                {formatRupiah(subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-cl-muted">
              <span>Biaya Jemput-Antar</span>
              <span className="font-medium text-cl-accent-ink font-mono tabular-nums">
                {pickupFee === 0 ? 'Gratis' : formatRupiah(pickupFee)}
              </span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-cl-accent-ink font-medium">
                <span>Diskon Voucher ({voucher?.code})</span>
                <span className="font-mono tabular-nums">- {formatRupiah(discount)}</span>
              </div>
            )}
            <div className="pt-3 border-t border-cl-border flex justify-between items-center">
              <span className="text-base font-semibold text-cl-ink">Total Perkiraan</span>
              <span className="text-xl font-semibold text-cl-accent-ink font-mono tabular-nums">
                {formatRupiah(totalPrice)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={proceedToPayment}
            className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
          >
            Lanjut ke Pembayaran ({draft.paymentMethod})
          </button>
        </aside>
      </div>
    </div>
  )
}
