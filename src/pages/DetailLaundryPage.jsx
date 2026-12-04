import { useState } from 'react'
import { ArrowLeft, Clock, MapPin, ShieldCheck, Star, Truck } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { formatRupiah, MOCK_LAUNDRIES } from '../data/mockLaundries'

export function DetailLaundryPage() {
  const { state, goBack, openCheckout } = usePrototype()
  const laundry = MOCK_LAUNDRIES.find((l) => l.id === state.activeLaundryId) || MOCK_LAUNDRIES[0]
  const [tab, setTab] = useState('services')

  return (
    <div className="p-4 md:p-8 space-y-5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => goBack('S04')}
          className="min-w-[44px] min-h-[44px] rounded-lg bg-cl-surface border border-cl-border hover:bg-cl-tint flex items-center justify-center cursor-pointer"
          aria-label="Kembali ke Beranda"
        >
          <ArrowLeft className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
        </button>
        <div>
          <p className="text-xs font-medium text-cl-muted">Detail Mitra Laundry</p>
          <h1 className="text-xl md:text-2xl font-semibold text-cl-ink">{laundry.name}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          <div className="bg-cl-surface rounded-2xl border border-cl-border overflow-hidden shadow-[0_1px_2px_rgba(28,25,23,0.05)]">
            <img
              src={laundry.image}
              alt={laundry.imageAlt}
              className="w-full h-56 md:h-72 object-cover"
            />
            <div className="p-5 flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-md text-xs font-medium ${
                  laundry.isOpen ? 'bg-cl-sidebar text-cl-sidebar-ink' : 'bg-rose-800 text-white'
                }`}
              >
                {laundry.isOpen ? 'Buka Sekarang' : 'Tutup Sementara'}
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cl-muted-surface text-xs font-medium text-cl-ink font-mono tabular-nums">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" strokeWidth={1.5} />
                {laundry.rating} ({laundry.reviewCount} ulasan)
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cl-muted-surface text-xs font-medium text-cl-ink">
                <MapPin className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
                <span className="font-mono tabular-nums">{laundry.distanceKm} km</span> dari kos
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cl-tint text-cl-ink border border-cl-border text-xs font-medium">
                <Truck className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
                {laundry.freePickup ? 'Gratis Jemput-Antar' : `Jemput ${formatRupiah(laundry.pickupFee)}`}
              </span>
            </div>
          </div>

          {/* Sub Tabs */}
          <div className="flex gap-2 bg-cl-surface p-1 rounded-xl border border-cl-border">
            {[
              { id: 'services', label: 'Layanan & Tarif' },
              { id: 'reviews', label: `Ulasan (${laundry.reviews.length})` },
              { id: 'info', label: 'Info Gerai' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex-1 min-h-[44px] rounded-lg text-xs md:text-sm font-medium cursor-pointer ${
                  tab === t.id
                    ? 'bg-cl-sidebar text-cl-sidebar-ink'
                    : 'text-cl-muted hover:text-cl-ink hover:bg-cl-muted-surface'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'services' && (
            <div className="space-y-3">
              {laundry.services.map((srv) => (
                <div
                  key={srv.key}
                  className="bg-cl-surface rounded-xl p-4 md:p-5 border border-cl-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-semibold text-cl-ink">{srv.name}</h2>
                      {srv.express && (
                        <span className="px-2 py-1 rounded-md bg-cl-warn-bg text-cl-warn-ink text-xs font-medium">
                          Kilat
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-cl-muted mt-1">
                      {srv.etaLabel} • Minimal <span className="font-mono tabular-nums">{laundry.minOrderKg} {srv.unit}</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className="text-left sm:text-right">
                      <p className="text-lg font-semibold text-cl-ink font-mono tabular-nums">
                        {formatRupiah(srv.price)}
                      </p>
                      <p className="text-xs text-cl-muted">per {srv.unit}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openCheckout(laundry.id, { serviceKey: srv.key })}
                      className="min-h-[44px] px-4 py-2 rounded-lg bg-cl-cta-ink hover:bg-cl-cta-ink-hover text-cl-on-cta-ink text-xs font-medium cursor-pointer"
                    >
                      Pilih Layanan
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-3">
              {laundry.reviews.map((rev, idx) => (
                <div key={idx} className="bg-cl-surface rounded-xl p-5 border border-cl-border space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-cl-ink">{rev.author}</p>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-cl-warn-ink tabular-nums">
                      <Star className="w-4 h-4 fill-amber-500 text-amber-500" strokeWidth={1.5} /> 5.0
                    </span>
                  </div>
                  <p className="text-sm text-cl-muted">{rev.text}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'info' && (
            <div className="bg-cl-surface rounded-xl p-5 border border-cl-border space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cl-muted shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-medium text-cl-ink">Alamat Lengkap Gerai</p>
                  <p className="text-sm text-cl-muted">{laundry.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-cl-muted shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-medium text-cl-ink">Jam Operasional Harian</p>
                  <p className="text-sm text-cl-muted font-mono tabular-nums">{laundry.openHours} WIB</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-cl-muted shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-medium text-cl-ink">Jaminan Pisah Warna & Nota Digital</p>
                  <p className="text-sm text-cl-muted">
                    Setiap pesanan dicatat lengkap beserta rincian berat, slot jemput, dan catatan khusus pakaian.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Summary Side Card */}
        <aside className="lg:col-span-4 bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-4 lg:sticky lg:top-8 shadow-[0_1px_2px_rgba(28,25,23,0.05)]">
          <h2 className="text-lg font-semibold text-cl-ink">Ringkasan Gerai</h2>
          <div className="space-y-3 text-sm text-cl-muted">
            <div className="flex justify-between">
              <span>Status Operasional</span>
              <span className="font-medium text-cl-ink">{laundry.isOpen ? 'Buka' : 'Tutup'}</span>
            </div>
            <div className="flex justify-between">
              <span>Jam Layanan</span>
              <span className="font-medium text-cl-ink font-mono tabular-nums">{laundry.openHours}</span>
            </div>
            <div className="flex justify-between">
              <span>Antar-Jemput Kos</span>
              <span className="font-medium text-cl-accent-ink font-mono tabular-nums">
                {laundry.freePickup ? 'Gratis' : formatRupiah(laundry.pickupFee)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Minimal Order</span>
              <span className="font-medium text-cl-ink font-mono tabular-nums">{laundry.minOrderKg} kg</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openCheckout(laundry.id)}
            className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent text-sm font-medium cursor-pointer"
          >
            Pesan Cepat di Gerai Ini
          </button>
        </aside>
      </div>
    </div>
  )
}
