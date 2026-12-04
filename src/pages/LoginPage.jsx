import { useState } from 'react'
import { AlertCircle, ArrowLeft, ArrowRight, Lock, Mail, MapPin, User } from 'lucide-react'
import { BrandMark } from '../components/BrandMark'
import { usePrototype } from '../context/PrototypeContext'

export function LoginPage() {
  const { navigate, loginUser } = usePrototype()
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('Rizky Pratama')
  const [contact, setContact] = useState('rizky.mahasiswa@unsika.ac.id')
  const [password, setPassword] = useState('unsika2026')
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const validate = () => {
    const nextErrors = {}
    const cleanContact = contact.trim()
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact)
    const isPhone = /^08\d{8,11}$/.test(cleanContact.replace(/[\s-]/g, ''))
    if (mode === 'register' && name.trim().length < 3) {
      nextErrors.name = 'Nama lengkap minimal 3 huruf agar kurir mudah mengenali.'
    }
    if (!isEmail && !isPhone) {
      nextErrors.contact = 'Masukkan email kampus valid atau nomor WhatsApp (08xxxxxxxxxx).'
    }
    if (password.length < 6) {
      nextErrors.password = 'Kata sandi minimal 6 karakter.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      loginUser(
        {
          name: name.trim() || 'Rizky Pratama',
          email: contact.trim(),
        },
        mode === 'login'
      )
    }, 320)
  }

  return (
    <div className="min-h-screen bg-cl-canvas flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl bg-cl-surface rounded-2xl border border-cl-border shadow-[0_1px_2px_rgba(28,25,23,0.05)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Forest Context Column */}
        <div className="md:col-span-5 bg-cl-sidebar text-cl-sidebar-ink p-6 md:p-8 flex flex-col justify-between gap-6">
          <div>
            <button
              type="button"
              onClick={() => navigate('S01')}
              className="min-h-[44px] inline-flex items-center gap-2 text-xs font-medium text-cl-sidebar-soft hover:text-cl-sidebar-ink cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-cl-sidebar-muted" strokeWidth={1.5} />
              <span>Kembali ke Pengenalan</span>
            </button>

            <div className="mt-6 flex items-center gap-3">
              <BrandMark size={36} />
              <span className="text-lg font-semibold text-cl-sidebar-ink">CleanLoop</span>
            </div>
            <h1 className="mt-5 text-2xl font-semibold leading-snug">
              Satu akun untuk seluruh pesanan laundry kos
            </h1>
            <p className="mt-2 text-sm text-cl-sidebar-soft leading-relaxed">
              Simpan alamat kamar kos, pantau 5 tahap cucian secara langsung, dan simpan Nota Digital di akun mahasiswa.
            </p>
          </div>

          <div className="bg-cl-sidebar-sub rounded-xl p-4 border border-cl-sidebar-border space-y-2">
            <p className="text-xs text-cl-sidebar-soft leading-relaxed">
              &ldquo;Sebelumnya selalu harus chat WA tanya baju sudah disetrika atau belum. Pakai CleanLoop tinggal cek status dari laptop.&rdquo;
            </p>
            <p className="text-xs font-medium text-cl-sidebar-muted">
              Dimas, S1 Informatika UNSIKA
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="md:col-span-7 p-6 md:p-8">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl md:text-2xl font-semibold text-cl-ink">
              {mode === 'login' ? 'Masuk ke CleanLoop' : 'Daftar Akun Mahasiswa'}
            </h2>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-cl-ink bg-cl-tint border border-cl-border px-3 py-1 rounded-md">
              <MapPin className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
              UNSIKA Area
            </span>
          </div>

          {/* Tabs */}
          <div className="mt-5 grid grid-cols-2 gap-2 p-1 bg-cl-muted-surface rounded-xl border border-cl-border">
            {[
              { id: 'login', label: 'Masuk' },
              { id: 'register', label: 'Daftar Akun' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setMode(t.id)
                  setErrors({})
                }}
                className={`min-h-[44px] rounded-lg text-sm font-medium cursor-pointer ${
                  mode === t.id
                    ? 'bg-cl-sidebar text-cl-sidebar-ink'
                    : 'text-cl-muted hover:text-cl-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {mode === 'register' && (
              <div>
                <label htmlFor="auth-name" className="block text-xs font-medium text-cl-ink mb-2">
                  Nama Lengkap Mahasiswa
                </label>
                <div className="relative">
                  <User
                    className="w-4 h-4 text-cl-muted absolute left-3 top-1/2 -translate-y-1/2"
                    strokeWidth={1.5}
                  />
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Dimas Pratama"
                    className={`w-full min-h-[44px] pl-10 pr-4 py-2 rounded-lg border text-sm text-cl-ink placeholder:text-cl-muted ${
                      errors.name ? 'border-rose-600 bg-cl-danger-bg' : 'border-cl-border bg-cl-surface'
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-2 flex items-center gap-2 text-xs font-medium text-cl-danger-ink">
                    <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    {errors.name}
                  </p>
                )}
              </div>
            )}

            <div>
              <label htmlFor="auth-contact" className="block text-xs font-medium text-cl-ink mb-2">
                Email Kampus / No. WhatsApp
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-cl-muted absolute left-3 top-1/2 -translate-y-1/2"
                  strokeWidth={1.5}
                />
                <input
                  id="auth-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="nama@unsika.ac.id atau 0812..."
                  className={`w-full min-h-[44px] pl-10 pr-4 py-2 rounded-lg border text-sm text-cl-ink placeholder:text-cl-muted ${
                    errors.contact ? 'border-rose-600 bg-cl-danger-bg' : 'border-cl-border bg-cl-surface'
                  }`}
                />
              </div>
              {errors.contact ? (
                <p className="mt-2 flex items-center gap-2 text-xs font-medium text-cl-danger-ink">
                  <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  {errors.contact}
                </p>
              ) : (
                <p className="mt-2 text-xs text-cl-muted">
                  Format diterima: email @unsika.ac.id atau nomor 08xxxxxxxxxx
                </p>
              )}
            </div>

            <div>
              <label htmlFor="auth-pass" className="block text-xs font-medium text-cl-ink mb-2">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-cl-muted absolute left-3 top-1/2 -translate-y-1/2"
                  strokeWidth={1.5}
                />
                <input
                  id="auth-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className={`w-full min-h-[44px] pl-10 pr-4 py-2 rounded-lg border text-sm text-cl-ink placeholder:text-cl-muted ${
                    errors.password ? 'border-rose-600 bg-cl-danger-bg' : 'border-cl-border bg-cl-surface'
                  }`}
                />
              </div>
              {errors.password && (
                <p className="mt-2 flex items-center gap-2 text-xs font-medium text-cl-danger-ink">
                  <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-cl-accent hover:bg-cl-accent-hover disabled:opacity-50 text-cl-on-accent text-sm font-medium cursor-pointer"
            >
              {isLoading ? 'Memverifikasi akun...' : mode === 'login' ? 'Masuk' : 'Daftar & Atur Alamat Kos'}
            </button>
          </form>

          <div className="mt-5 pt-5 border-t border-cl-border">
            <button
              type="button"
              onClick={() => navigate('S03')}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-cl-tint hover:bg-cl-tint-hover text-cl-ink text-sm font-medium cursor-pointer"
            >
              <span>Masuk Cepat Mahasiswa Demo (Atur Alamat Kos)</span>
              <ArrowRight className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
