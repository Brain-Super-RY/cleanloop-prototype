import { useState } from 'react'
import { AlertCircle, ArrowLeft, CheckCircle2, Tag } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { MOCK_VOUCHERS } from '../data/mockLaundries'

export function VoucherPage() {
  const { state, goBack, applyVoucher, navigate } = usePrototype()
  const [codeInput, setCodeInput] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const handleManualApply = (e) => {
    e.preventDefault()
    if (!codeInput.trim()) {
      setErrorMsg('Masukkan kode promo terlebih dahulu, misal GRATISJEMPUT.')
      return
    }
    const res = applyVoucher(codeInput)
    if (!res.ok) {
      setErrorMsg(res.error)
    } else {
      setErrorMsg('')
      navigate('S06')
    }
  }

  return (
    <div className="p-4 md:p-8 space-y-5 max-w-4xl mx-auto">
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
          <p className="text-xs font-medium text-cl-muted">Hemat Biaya Cuci Kos</p>
          <h1 className="text-xl md:text-2xl font-semibold text-cl-ink">Voucher & Promo Mahasiswa</h1>
        </div>
      </div>

      {/* Manual Input Code with Error Validation */}
      <form
        onSubmit={handleManualApply}
        className="bg-cl-surface rounded-xl p-5 border border-cl-border space-y-3"
      >
        <label htmlFor="promo-code-input" className="block text-sm font-semibold text-cl-ink">
          Punya Kode Promo Khusus?
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="promo-code-input"
            type="text"
            value={codeInput}
            onChange={(e) => {
              setCodeInput(e.target.value.toUpperCase())
              if (errorMsg) setErrorMsg('')
            }}
            placeholder="Ketik kode promo"
            className={`flex-1 min-h-[44px] px-4 py-2 rounded-lg border font-mono text-sm font-medium text-cl-ink placeholder:text-cl-muted uppercase ${
              errorMsg ? 'border-rose-600 bg-cl-danger-bg' : 'border-cl-border bg-cl-surface'
            }`}
          />
          <button
            type="submit"
            className="min-h-[44px] px-5 py-2 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
          >
            Terapkan Kode
          </button>
        </div>
        {errorMsg && (
          <p className="flex items-center gap-2 text-xs font-medium text-cl-danger-ink">
            <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            <span>{errorMsg}</span>
          </p>
        )}
      </form>

      {/* Voucher Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_VOUCHERS.map((v) => {
          const isApplied = state.checkoutDraft.voucherCode === v.code
          return (
            <div
              key={v.code}
              className={`bg-cl-surface rounded-xl p-5 border flex flex-col justify-between gap-4 ${
                isApplied ? 'border-cl-accent ring-1 ring-cl-accent' : 'border-cl-border'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cl-tint text-cl-ink font-mono text-xs font-medium">
                    <Tag className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
                    {v.code}
                  </span>
                  <span className="text-xs font-medium text-cl-muted">{v.tag}</span>
                </div>
                <h2 className="text-base font-semibold text-cl-ink">{v.title}</h2>
                <p className="text-xs text-cl-muted leading-relaxed">{v.description}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  applyVoucher(v.code)
                  navigate('S06')
                }}
                className={`w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-medium cursor-pointer ${
                  isApplied
                    ? 'bg-cl-sidebar text-cl-sidebar-ink'
                    : 'bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent'
                }`}
              >
                {isApplied && <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />}
                <span>{isApplied ? 'Sedang Dipakai' : 'Pakai Voucher Ini'}</span>
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
