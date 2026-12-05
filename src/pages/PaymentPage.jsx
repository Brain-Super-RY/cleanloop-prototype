import { useEffect, useRef, useState } from 'react'
import { AlertCircle, ArrowLeft, CheckCircle2, Clock, RefreshCw, ShieldCheck, Wallet } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { formatRupiah } from '../data/mockLaundries'

const QRIS_TTL_SECONDS = 15 * 60 - 1

function formatCountdown(totalSec) {
  const mins = String(Math.floor(totalSec / 60)).padStart(2, '0')
  const secs = String(totalSec % 60).padStart(2, '0')
  return `${mins}:${secs}`
}

export function PaymentPage() {
  const { state, goBack, finalizePayment } = usePrototype()
  const order = state.pendingPaymentOrder
  const [paymentError, setPaymentError] = useState(false)
  const [method, setMethod] = useState(order?.paymentMethod || 'QRIS')
  const [secondsLeft, setSecondsLeft] = useState(QRIS_TTL_SECONDS)
  const errorAlertRef = useRef(null)

  useEffect(() => {
    setSecondsLeft(QRIS_TTL_SECONDS)
    setPaymentError(false)
  }, [order?.id])

  useEffect(() => {
    if (paymentError && errorAlertRef.current) {
      errorAlertRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [paymentError])

  useEffect(() => {
    if (!order || method !== 'QRIS' || paymentError) return undefined
    if (secondsLeft <= 0) {
      setPaymentError(true)
      return undefined
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [order, method, paymentError, secondsLeft])

  if (!order) {
    return (
      <div className="p-6 md:p-8 max-w-xl mx-auto">
        <div className="bg-cl-surface rounded-xl p-6 border border-cl-border text-center space-y-3">
          <p className="text-base font-semibold text-cl-ink">Belum ada transaksi menunggu pembayaran</p>
          <button
            type="button"
            onClick={() => goBack('S04')}
            className="min-h-[44px] px-5 py-2 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 md:p-8 space-y-5 max-w-5xl mx-auto">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => goBack('S06')}
          className="min-w-[44px] min-h-[44px] rounded-lg bg-cl-surface border border-cl-border hover:bg-cl-tint flex items-center justify-center cursor-pointer"
          aria-label="Kembali ke Checkout"
        >
          <ArrowLeft className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
        </button>
        <div>
          <p className="text-xs font-medium text-cl-muted">Konfirmasi Pembayaran Aman</p>
          <h1 className="text-xl md:text-2xl font-semibold text-cl-ink">
            Pembayaran ({method}) • <span className="font-mono tabular-nums">{order.id}</span>
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Instructions */}
        <div className="lg:col-span-7 bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-5">
          {method === 'QRIS' ? (
            <>
              <div className="flex items-center justify-between gap-2 bg-cl-sidebar text-cl-sidebar-ink px-4 py-3 rounded-xl border border-cl-sidebar-border">
                <span className="text-xs font-medium">Kode QRIS CleanLoop</span>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-amber-200 tabular-nums">
                  <Clock className="w-4 h-4" strokeWidth={1.5} />
                  {secondsLeft > 0 ? `Berlaku ${formatCountdown(secondsLeft)}` : 'Kedaluwarsa'}
                </span>
              </div>

              {paymentError && (
                <div
                  ref={errorAlertRef}
                  className="p-4 rounded-xl bg-cl-danger-bg border border-cl-danger-border space-y-3"
                  role="alert"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-4 h-4 text-cl-danger-ink shrink-0 mt-1" strokeWidth={1.5} />
                    <div>
                      <p className="text-sm font-semibold text-cl-danger-ink">
                        Pembayaran QRIS Belum Terverifikasi / Timeout
                      </p>
                      <p className="text-xs text-cl-danger-ink mt-1">
                        Koneksi e-wallet terputus atau sesi QR kedaluwarsa. Anda bisa membuat QR baru atau langsung beralih ke COD Tunai tanpa mengulang isi formulir.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentError(false)
                        setSecondsLeft(QRIS_TTL_SECONDS)
                      }}
                      className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-xs font-medium cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" strokeWidth={1.5} />
                      <span>Coba Ulang QRIS</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentError(false)
                        setMethod('COD Tunai')
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-lg bg-cl-surface border border-cl-danger-border text-cl-danger-ink text-xs font-medium cursor-pointer"
                    >
                      Ganti ke COD Tunai
                    </button>
                  </div>
                </div>
              )}

              {/* crisp vector QR illustration (quiet zone intentionally bg-white for scanner reliability) */}
              <div className="flex flex-col items-center justify-center p-6 rounded-xl bg-cl-muted-surface border border-cl-border">
                <svg
                  width="180"
                  height="180"
                  viewBox="0 0 120 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Kode QRIS Simulasi Pembayaran CleanLoop"
                  className="bg-white p-3 rounded-xl border border-[#E2DFD5]"
                >
                  <rect x="8" y="8" width="32" height="32" rx="4" stroke="#1C1917" strokeWidth="6" />
                  <rect x="18" y="18" width="12" height="12" fill="#1C1917" />
                  <rect x="80" y="8" width="32" height="32" rx="4" stroke="#1C1917" strokeWidth="6" />
                  <rect x="90" y="18" width="12" height="12" fill="#1C1917" />
                  <rect x="8" y="80" width="32" height="32" rx="4" stroke="#1C1917" strokeWidth="6" />
                  <rect x="18" y="90" width="12" height="12" fill="#1C1917" />
                  <rect x="48" y="10" width="8" height="8" fill="#1C1917" />
                  <rect x="62" y="14" width="10" height="10" fill="#047857" />
                  <rect x="50" y="30" width="20" height="8" fill="#1C1917" />
                  <rect x="12" y="48" width="16" height="8" fill="#1C1917" />
                  <rect x="36" y="48" width="12" height="20" fill="#047857" />
                  <rect x="54" y="50" width="16" height="16" fill="#1C1917" />
                  <rect x="78" y="48" width="14" height="12" fill="#1C1917" />
                  <rect x="98" y="50" width="12" height="24" fill="#1C1917" />
                  <rect x="50" y="76" width="14" height="12" fill="#1C1917" />
                  <rect x="72" y="74" width="18" height="14" fill="#047857" />
                  <rect x="96" y="84" width="14" height="26" fill="#1C1917" />
                  <rect x="54" y="96" width="26" height="12" fill="#1C1917" />
                </svg>
                <p className="mt-3 text-xs font-medium text-cl-ink">
                  Total Bayar:{' '}
                  <span className="text-cl-accent-ink font-mono font-semibold tabular-nums">
                    {formatRupiah(order.totalPrice)}
                  </span>
                </p>
                <p className="text-xs text-cl-muted mt-1 text-center">
                  Mendukung GoPay, OVO, DANA, ShopeePay, dan Mobile Banking. Jika waktu habis, Anda bisa buat QR baru atau ganti ke COD.
                </p>
              </div>
            </>
          ) : (
            <div className="p-5 rounded-xl bg-cl-muted-surface border border-cl-border space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cl-sidebar text-cl-sidebar-ink flex items-center justify-center">
                  <Wallet className="w-4 h-4 text-cl-sidebar-soft" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-cl-ink">Konfirmasi Pembayaran COD Tunai</h2>
                  <p className="text-xs text-cl-muted">Siapkan uang tunai saat kurir menimbang di kos</p>
                </div>
              </div>
              <p className="text-xs text-cl-muted leading-relaxed">
                Kurir membawa bukti timbangan digital dan Nota Digital otomatis tersimpan di akun Anda. Anda juga dapat beralih ke QRIS kapan saja sebelum penjemputan.
              </p>
            </div>
          )}
        </div>

        {/* Right Summary & Actions */}
        <aside className="lg:col-span-5 bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-4">
          <h2 className="text-lg font-semibold text-cl-ink">Rincian Transaksi</h2>
          <div className="space-y-2 text-sm text-cl-muted">
            <div className="flex justify-between">
              <span>Mitra</span>
              <span className="font-medium text-cl-ink">{order.laundryName}</span>
            </div>
            <div className="flex justify-between">
              <span>Paket</span>
              <span className="font-medium text-cl-ink">{order.serviceName}</span>
            </div>
            <div className="flex justify-between">
              <span>Slot Jemput</span>
              <span className="font-medium text-cl-ink">{order.pickupSlot}</span>
            </div>
            <div className="pt-3 border-t border-cl-border flex justify-between items-center">
              <span className="font-semibold text-cl-ink">Total Tagihan</span>
              <span className="text-xl font-semibold text-cl-accent-ink font-mono tabular-nums">
                {formatRupiah(order.totalPrice)}
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <p className="text-[11px] font-medium uppercase tracking-wide text-cl-muted">
              Kontrol Simulasi Demo
            </p>
            <button
              type="button"
              onClick={() => finalizePayment(method)}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
              <span>
                {method === 'QRIS' ? 'Simulasi Demo: Bayar Berhasil' : 'Konfirmasi Pesanan COD'}
              </span>
            </button>

            {method === 'QRIS' && (
              <button
                type="button"
                onClick={() => setPaymentError(true)}
                className="w-full min-h-[44px] px-4 py-2 rounded-lg border border-cl-danger-border bg-cl-danger-bg hover:bg-cl-danger-bg-hover text-cl-danger-ink text-xs font-medium cursor-pointer"
              >
                Simulasi Demo: Pembayaran Gagal / Uji Recovery
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-cl-muted pt-1">
            <ShieldCheck className="w-4 h-4 text-cl-muted shrink-0" strokeWidth={1.5} />
            <span>Kembali ke Checkout tidak menghapus isian catatan dan slot jemput Anda</span>
          </div>
        </aside>
      </div>
    </div>
  )
}
