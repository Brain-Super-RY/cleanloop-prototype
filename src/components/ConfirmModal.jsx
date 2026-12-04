import { AlertTriangle, X } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'

export function ConfirmModal() {
  const { confirmModal, setConfirmModal } = usePrototype()

  if (!confirmModal) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-md bg-cl-surface rounded-2xl p-6 shadow-[0_8px_24px_rgba(28,25,23,0.12)] border border-cl-border animate-sheet-up">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cl-danger-bg border border-cl-danger-border flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4 text-cl-danger-ink" strokeWidth={1.5} />
            </div>
            <h2 id="confirm-modal-title" className="text-lg font-semibold text-cl-ink">
              {confirmModal.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setConfirmModal(null)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-cl-muted hover:bg-cl-muted-surface cursor-pointer"
            aria-label="Tutup dialog"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <p className="mt-3 text-sm text-cl-muted leading-relaxed">{confirmModal.message}</p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setConfirmModal(null)}
            className="min-h-[44px] px-4 py-2 rounded-lg border border-cl-border bg-cl-surface hover:bg-cl-muted-surface text-sm font-medium text-cl-ink cursor-pointer"
          >
            {confirmModal.cancelLabel || 'Kembali'}
          </button>
          <button
            type="button"
            onClick={confirmModal.onConfirm}
            className="min-h-[44px] px-5 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-sm font-medium text-white cursor-pointer"
          >
            {confirmModal.confirmLabel || 'Ya, Lanjutkan'}
          </button>
        </div>
      </div>
    </div>
  )
}
