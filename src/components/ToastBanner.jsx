import { AlertCircle, CheckCircle2, Info } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'

export function ToastBanner() {
  const { toast } = usePrototype()
  if (!toast) return null

  const styleMap = {
    success: {
      bg: 'bg-cl-sidebar border-cl-sidebar-border text-cl-sidebar-ink',
      iconCls: 'text-cl-sidebar-soft',
      Icon: CheckCircle2,
    },
    warning: {
      bg: 'bg-rose-900 border-rose-700 text-white',
      iconCls: 'text-rose-200',
      Icon: AlertCircle,
    },
    info: {
      bg: 'bg-cl-sidebar-sub border-cl-sidebar-active-border text-cl-sidebar-ink',
      iconCls: 'text-cl-sidebar-soft',
      Icon: Info,
    },
  }
  const current = styleMap[toast.tone] || styleMap.info
  const Icon = current.Icon

  return (
    <div
      className={`fixed bottom-36 left-4 right-4 md:bottom-6 md:left-6 md:right-auto md:max-w-md z-50 px-4 py-3 rounded-xl border shadow-[0_8px_24px_rgba(28,25,23,0.12)] flex items-center gap-3 animate-slide-down ${current.bg}`}
      role="status"
      aria-live="polite"
    >
      <Icon className={`w-4 h-4 shrink-0 ${current.iconCls}`} strokeWidth={1.5} />
      <span className="text-sm font-medium leading-snug">{toast.message}</span>
    </div>
  )
}
