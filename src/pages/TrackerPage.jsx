import {
  CalendarClock,
  CheckCircle2,
  FastForward,
  Lock,
  MessageSquare,
  Receipt,
  Star,
  Truck,
  XCircle,
} from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { formatRupiah, ORDER_STAGES } from '../data/mockLaundries'

export function TrackerPage() {
  const {
    state,
    activeOrders,
    navigate,
    advanceOrderStatus,
    requestCancelOrder,
    setSelectedOrderId,
    setReviewTargetOrderId,
  } = usePrototype()

  const order =
    state.orders.find((o) => o.id === state.selectedOrderId) ||
    activeOrders[0] ||
    state.orders[0]

  if (!order) {
    return (
      <div className="p-6 md:p-8">
        <div className="bg-cl-surface rounded-2xl p-8 border border-cl-border text-center space-y-3">
          <p className="text-lg font-semibold text-cl-ink">Belum ada pesanan aktif</p>
          <p className="text-sm text-cl-muted">Mulai pesan laundry dari Beranda untuk melacak progres</p>
          <button
            type="button"
            onClick={() => navigate('S04')}
            className="min-h-[44px] px-5 py-2 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
          >
            Cari Laundry
          </button>
        </div>
      </div>
    )
  }

  const canModifySchedule = order.status === 'active' && order.stageIndex === 0
  const isCompleted = order.status === 'completed'

  return (
    <div>
      {/* Mobile Forest Slate Header */}
      <header className="md:hidden bg-cl-sidebar text-cl-sidebar-ink px-4 pt-5 pb-6 rounded-b-2xl border-b border-cl-sidebar-border">
        <p className="text-xs font-medium text-cl-sidebar-muted">Live Status Tracker & Nota Digital</p>
        <h1 className="text-xl font-semibold mt-1">
          <span className="font-mono tabular-nums">{order.id}</span> • {order.laundryName}
        </h1>
        <p className="text-xs text-cl-sidebar-soft mt-1">Estimasi selesai: {order.etaText}</p>
      </header>

      <div className="p-4 md:p-8 space-y-5">
        {activeOrders.length > 1 && (
          <div className="md:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {activeOrders.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setSelectedOrderId(o.id)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg font-mono text-xs font-medium border whitespace-nowrap cursor-pointer tabular-nums ${
                  o.id === order.id
                    ? 'bg-cl-accent text-cl-on-accent border-cl-accent'
                    : 'bg-cl-surface text-cl-ink border-cl-border'
                }`}
              >
                {o.id} • {o.laundryName}
              </button>
            ))}
          </div>
        )}

        <div className="hidden md:flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-cl-ink">
              Lacak Cucian & Nota Digital
            </h1>
            <p className="text-sm text-cl-muted mt-1">
              Pantau 5 tahap pengerjaan secara langsung tanpa perlu bertanya lewat chat
            </p>
          </div>
          {activeOrders.length > 1 && (
            <div className="flex items-center gap-2">
              {activeOrders.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setSelectedOrderId(o.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-lg font-mono text-xs font-medium border cursor-pointer tabular-nums ${
                    o.id === order.id
                      ? 'bg-cl-cta-ink text-cl-on-cta-ink border-cl-cta-ink'
                      : 'bg-cl-surface text-cl-ink border-cl-border'
                  }`}
                >
                  {o.id}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 5-Stage Route Stepper + Courier Card */}
          <div className="lg:col-span-7 space-y-5">
            <section className="bg-cl-surface rounded-2xl p-5 md:p-6 border border-cl-border space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-block px-2 py-1 rounded-md bg-cl-tint text-cl-ink font-mono text-xs font-medium tabular-nums">
                    {order.id}
                  </span>
                  <h2 className="mt-2 text-lg font-semibold text-cl-ink">{order.laundryName}</h2>
                </div>
                <span
                  className={`px-3 py-1 rounded-md text-xs font-medium ${
                    order.status === 'cancelled'
                      ? 'bg-cl-danger-bg text-cl-danger-ink border border-cl-danger-border'
                      : isCompleted
                      ? 'bg-cl-tint text-cl-accent-ink border border-cl-border'
                      : 'bg-cl-sidebar text-cl-sidebar-ink border border-cl-sidebar-border'
                  }`}
                >
                  {order.status === 'cancelled'
                    ? 'Dibatalkan'
                    : isCompleted
                    ? 'Selesai'
                    : ORDER_STAGES[order.stageIndex].label}
                </span>
              </div>

              {/* CleanLoop Signature: 2px Route Line & Single Active Node */}
              <div className="space-y-4 pt-2">
                {ORDER_STAGES.map((st, idx) => {
                  const done = order.status !== 'cancelled' && idx <= order.stageIndex
                  const current = order.status === 'active' && idx === order.stageIndex
                  return (
                    <div key={st.key} className="flex items-start gap-3 relative">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-medium border ${
                            current
                              ? 'bg-cl-surface border-2 border-cl-accent'
                              : done
                              ? 'bg-cl-sidebar border-cl-sidebar-border text-cl-sidebar-ink'
                              : 'bg-cl-muted-surface border-cl-border text-cl-muted'
                          }`}
                        >
                          {current ? (
                            <span className="w-2 h-2 rounded-full bg-cl-accent" aria-hidden="true" />
                          ) : done ? (
                            <CheckCircle2 className="w-4 h-4 text-cl-sidebar-ink" strokeWidth={1.5} />
                          ) : (
                            idx + 1
                          )}
                        </div>
                        {idx < ORDER_STAGES.length - 1 && (
                          <div
                            className={`w-0.5 h-8 mt-1 ${
                              done && idx < order.stageIndex ? 'bg-cl-accent' : 'bg-cl-border'
                            }`}
                          />
                        )}
                      </div>
                      <div className="pb-2">
                        <p
                          className={`text-sm font-medium ${
                            current ? 'text-cl-accent-ink' : done ? 'text-cl-ink' : 'text-cl-muted'
                          }`}
                        >
                          {st.label}
                        </p>
                        <p className="text-xs text-cl-muted mt-1">{st.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {order.status === 'active' && (
                <div className="pt-4 border-t border-cl-divider flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => advanceOrderStatus(order.id)}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cl-sidebar hover:bg-cl-sidebar-sub border border-cl-sidebar-border text-cl-sidebar-ink text-xs font-medium cursor-pointer"
                  >
                    <FastForward className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
                    <span>Simulasi Demo: Tahap Berikutnya</span>
                  </button>
                </div>
              )}

              {isCompleted && !order.reviewed && (
                <button
                  type="button"
                  onClick={() => {
                    setReviewTargetOrderId(order.id)
                    navigate('S12')
                  }}
                  className="w-full min-h-[48px] flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
                >
                  <Star className="w-4 h-4 fill-current" strokeWidth={1.5} />
                  <span>Beri Ulasan & Rating Mitra</span>
                </button>
              )}
            </section>

            {/* Courier Card */}
            <section className="bg-cl-surface rounded-xl p-5 border border-cl-border flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cl-muted-surface border border-cl-border text-cl-muted flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs font-medium text-cl-muted">Kurir Penanggung Jawab</p>
                  <p className="text-sm font-semibold text-cl-ink">{order.courierName}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('S11')}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-xs font-medium cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                <span>Chat Kurir</span>
              </button>
            </section>
          </div>

          {/* Right: Digital Receipt + Schedule Controls */}
          <aside className="lg:col-span-5 space-y-4">
            <div className="bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-cl-divider">
                <span className="inline-flex items-center gap-2 text-base font-semibold text-cl-ink">
                  <Receipt className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
                  <span>Nota Digital Permanen</span>
                </span>
                <span className="px-2 py-1 rounded-md bg-cl-tint text-xs font-medium text-cl-ink">
                  {order.paymentMethod}
                </span>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-cl-muted">Kode Pesanan</dt>
                  <dd className="font-mono font-medium text-cl-ink tabular-nums">{order.id}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-cl-muted">Layanan</dt>
                  <dd className="font-medium text-cl-ink text-right">{order.serviceName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-cl-muted">Jumlah & Tarif</dt>
                  <dd className="font-mono font-medium text-cl-ink tabular-nums">
                    {order.quantity} {order.unit} x {formatRupiah(order.unitPrice)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-cl-muted">Slot Jemput</dt>
                  <dd className="font-medium text-cl-ink text-right">{order.pickupSlot}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-cl-muted">Alamat Kos</dt>
                  <dd className="font-normal text-cl-ink text-right max-w-[60%]">{order.address}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-cl-muted">Catatan Khusus</dt>
                  <dd className="font-normal text-cl-ink text-right">{order.notes || '-'}</dd>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between gap-2 text-cl-accent-ink font-medium">
                    <dt>Diskon Kupon {order.voucherCode ? `(${order.voucherCode})` : ''}</dt>
                    <dd className="font-mono tabular-nums">- {formatRupiah(order.discount)}</dd>
                  </div>
                )}
              </dl>

              <div className="pt-3 border-t border-cl-border flex items-center justify-between">
                <span className="text-sm font-semibold text-cl-ink">Total dibayar</span>
                <span className="text-xl font-semibold text-cl-accent-ink font-mono tabular-nums">
                  {formatRupiah(order.totalPrice)}
                </span>
              </div>

              <div className="pt-4 mt-2 border-t border-cl-divider space-y-2">
                {canModifySchedule ? (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('S10')}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-cl-border bg-cl-surface hover:bg-cl-muted-surface text-xs font-medium text-cl-ink cursor-pointer"
                    >
                      <CalendarClock className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
                      <span>Ubah Jadwal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => requestCancelOrder(order.id)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-cl-danger-bg hover:bg-cl-danger-bg-hover border border-cl-danger-border text-xs font-medium text-cl-danger-ink cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" strokeWidth={1.5} />
                      <span>Batalkan</span>
                    </button>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-cl-muted-surface border border-cl-border flex items-center gap-2 text-xs text-cl-muted">
                    <Lock className="w-4 h-4 text-cl-muted shrink-0" strokeWidth={1.5} />
                    <span>
                      Pembatalan dikunci karena cucian sudah memasuki tahap diproses/selesai
                    </span>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
