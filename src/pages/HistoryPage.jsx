import { useState } from 'react'
import { CheckCircle2, RotateCcw, Star } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { formatRupiah } from '../data/mockLaundries'

export function HistoryPage() {
  const { pastOrders, openCheckout, navigate, setReviewTargetOrderId } = usePrototype()
  const [filter, setFilter] = useState('all')

  const list = pastOrders.filter((o) => (filter === 'all' ? true : o.status === filter))

  return (
    <div className="p-4 md:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold text-cl-ink">
            Riwayat & Pesan Ulang 1-Klik
          </h1>
          <p className="text-sm text-cl-muted mt-1">
            Ulangi pesanan favorit dengan mitra, berat, dan catatan sebelumnya secara instan
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[
            { key: 'all', label: 'Semua' },
            { key: 'completed', label: 'Selesai' },
            { key: 'cancelled', label: 'Dibatalkan' },
          ].map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`min-h-[44px] px-3 py-2 rounded-md border text-xs font-medium cursor-pointer ${
                filter === f.key
                  ? 'bg-cl-cta-ink text-cl-on-cta-ink border-cl-cta-ink'
                  : 'bg-cl-surface text-cl-ink border-cl-border hover:bg-cl-tint'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <div className="bg-cl-surface rounded-2xl p-8 border border-cl-border text-center text-sm text-cl-muted">
          Belum ada riwayat transaksi pada filter ini
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {list.map((o) => (
            <article
              key={o.id}
              className="bg-cl-surface rounded-xl p-5 border border-cl-border flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-1 rounded-md bg-cl-tint text-cl-ink font-mono text-xs font-medium tabular-nums">
                    {o.id}
                  </span>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium border ${
                      o.status === 'cancelled'
                        ? 'bg-cl-danger-bg text-cl-danger-ink border-cl-danger-border'
                        : 'bg-cl-tint text-cl-accent-ink border-cl-border'
                    }`}
                  >
                    {o.status === 'cancelled' ? 'Dibatalkan' : 'Selesai'}
                  </span>
                </div>

                <h2 className="text-base font-semibold text-cl-ink">{o.laundryName}</h2>
                <p className="text-xs text-cl-muted">
                  {o.serviceName} •{' '}
                  <span className="font-mono tabular-nums">{o.quantity} {o.unit}</span> • {o.paymentMethod}
                </p>
                <p className="text-xs text-cl-muted">{o.createdAt}</p>
                {o.notes && (
                  <p className="text-xs font-medium text-cl-ink bg-cl-muted-surface border border-cl-border px-3 py-2 rounded-md inline-block">
                    Catatan: {o.notes}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-cl-divider flex flex-wrap items-center justify-between gap-3">
                <p className="text-base font-semibold text-cl-ink font-mono tabular-nums">
                  {formatRupiah(o.totalPrice)}
                </p>

                <div className="flex items-center gap-2">
                  {o.status === 'completed' && !o.reviewed ? (
                    <button
                      type="button"
                      onClick={() => {
                        setReviewTargetOrderId(o.id)
                        navigate('S12')
                      }}
                      className="min-h-[44px] inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-cl-border bg-cl-surface hover:bg-cl-muted-surface text-xs font-medium text-cl-ink cursor-pointer"
                    >
                      <Star className="w-4 h-4 text-amber-500" strokeWidth={1.5} />
                      <span>Beri Ulasan</span>
                    </button>
                  ) : o.reviewed ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-cl-accent-ink px-2 font-mono tabular-nums">
                      <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} /> Diulas ({o.rating}/5)
                    </span>
                  ) : null}

                  <button
                    type="button"
                    onClick={() =>
                      openCheckout(o.laundryId, {
                        serviceKey: o.serviceKey,
                        quantity: o.quantity,
                        notes: o.notes,
                        paymentMethod: o.paymentMethod,
                      })
                    }
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-xs font-medium cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                    <span>Pesan Ulang (1-Klik)</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
