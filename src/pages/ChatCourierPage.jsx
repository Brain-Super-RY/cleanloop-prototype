import { useState } from 'react'
import { ArrowLeft, Send, Truck } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { COURIER_QUICK_REPLIES, formatRupiah } from '../data/mockLaundries'

export function ChatCourierPage() {
  const { state, activeOrders, goBack, sendChatMessage } = usePrototype()
  const order =
    state.orders.find((o) => o.id === state.selectedOrderId) ||
    activeOrders[0] ||
    state.orders[0]

  const orderId = order?.id || 'CL-2041'
  const messages = state.chatThreads[orderId] || [
    {
      id: 'init-1',
      sender: 'courier',
      text: `Saya kurir untuk pesanan ${orderId}. Silakan beri tahu patokan kos atau titik titip cucian.`,
      time: 'Sekarang',
    },
  ]
  const [draft, setDraft] = useState('')

  const handleSend = (e) => {
    e.preventDefault()
    if (!draft.trim()) return
    sendChatMessage(orderId, draft)
    setDraft('')
  }

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => goBack('S09')}
          className="min-w-[44px] min-h-[44px] rounded-lg bg-cl-surface border border-cl-border hover:bg-cl-tint flex items-center justify-center cursor-pointer"
          aria-label="Kembali ke Lacak"
        >
          <ArrowLeft className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
        </button>
        <div>
          <p className="text-xs font-medium text-cl-muted">Koordinasi Jemput-Antar Kos</p>
          <h1 className="text-xl font-semibold text-cl-ink">
            {order?.courierName || 'Mas Riko (Kurir Kos)'}
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 bg-cl-surface rounded-2xl border border-cl-border overflow-hidden flex flex-col min-h-[460px]">
          <div className="bg-cl-sidebar text-cl-sidebar-ink px-5 py-3 border-b border-cl-sidebar-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
              <span className="text-sm font-medium">
                <span className="font-mono tabular-nums">{orderId}</span> • {order?.laundryName}
              </span>
            </div>
            <span className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-cl-sidebar-sub border border-cl-sidebar-border text-xs font-medium text-cl-sidebar-soft">
              <span className="w-2 h-2 rounded-full bg-[#34D399]" aria-hidden="true" />
              Online
            </span>
          </div>

          <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[360px] bg-cl-muted-surface/60">
            {messages.map((m) => {
              const isUser = m.sender === 'user'
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[82%] px-4 py-2 rounded-xl text-sm leading-relaxed ${
                      isUser
                        ? 'bg-cl-accent text-cl-on-accent rounded-br-sm'
                        : 'bg-cl-surface border border-cl-border text-cl-ink rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="font-mono text-xs text-cl-muted mt-1 px-1">{m.time}</span>
                </div>
              )
            })}
          </div>

          <div className="p-4 border-t border-cl-border bg-cl-surface space-y-3">
            <div className="flex flex-wrap gap-2">
              {COURIER_QUICK_REPLIES.map((qr) => (
                <button
                  key={qr}
                  type="button"
                  onClick={() => sendChatMessage(orderId, qr)}
                  className="min-h-[40px] px-3 py-2 rounded-md bg-cl-tint hover:bg-cl-tint-hover text-cl-ink text-xs font-medium cursor-pointer"
                >
                  {qr}
                </button>
              ))}
            </div>

            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ketik pesan ke kurir"
                aria-label="Ketik pesan ke kurir"
                className="flex-1 min-h-[44px] px-4 py-2 rounded-lg border border-cl-border bg-cl-surface text-cl-ink placeholder:text-cl-muted text-sm"
              />
              <button
                type="submit"
                className="min-w-[44px] min-h-[44px] px-4 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent flex items-center justify-center gap-2 text-xs font-medium cursor-pointer"
                aria-label="Kirim pesan"
              >
                <Send className="w-4 h-4" strokeWidth={1.5} />
                <span className="hidden sm:inline">Kirim</span>
              </button>
            </form>
          </div>
        </div>

        {order && (
          <aside className="lg:col-span-4 bg-cl-surface rounded-2xl p-5 border border-cl-border space-y-3">
            <h2 className="text-base font-semibold text-cl-ink">Konteks Pesanan</h2>
            <p className="text-xs text-cl-muted">
              {order.serviceName} (<span className="font-mono tabular-nums">{order.quantity} {order.unit}</span>)
            </p>
            <p className="text-xs font-medium text-cl-ink">Slot: {order.pickupSlot}</p>
            <p className="text-xs text-cl-muted">Alamat: {order.address}</p>
            <p className="text-sm font-semibold text-cl-accent-ink font-mono tabular-nums">
              Total: {formatRupiah(order.totalPrice)} ({order.paymentMethod})
            </p>
          </aside>
        )}
      </div>
    </div>
  )
}
