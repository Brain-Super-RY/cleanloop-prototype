import { useState } from 'react'
import { ArrowLeft, Star } from 'lucide-react'
import { usePrototype } from '../context/PrototypeContext'
import { formatRupiah, REVIEW_TAG_CHIPS } from '../data/mockLaundries'

export function ReviewPage() {
  const { state, goBack, submitReview } = usePrototype()
  const target =
    state.orders.find((o) => o.id === state.reviewTargetOrderId) ||
    state.orders.find((o) => o.status === 'completed') ||
    state.orders[0]

  const [rating, setRating] = useState(0)
  const [selectedTags, setSelectedTags] = useState([])
  const [text, setText] = useState('')

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!target || rating === 0) return
    submitReview(target.id, { rating, tags: selectedTags, text })
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => goBack('S15')}
          className="min-w-[44px] min-h-[44px] rounded-lg bg-cl-surface border border-cl-border hover:bg-cl-tint flex items-center justify-center cursor-pointer"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-4 h-4 text-cl-muted" strokeWidth={1.5} />
        </button>
        <div>
          <p className="text-xs font-medium text-cl-muted">Penilaian Layanan Laundry</p>
          <h1 className="text-xl md:text-2xl font-semibold text-cl-ink">Beri Ulasan & Rating</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="md:col-span-7 bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-5"
        >
          <div>
            <p className="text-sm font-semibold text-cl-ink">Seberapa puas dengan hasil cucian?</p>
            <div className="flex items-center gap-2 mt-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  aria-label={`Beri ${n} bintang`}
                  className="min-w-[44px] min-h-[44px] rounded-lg bg-cl-muted-surface hover:bg-cl-tint border border-cl-border flex items-center justify-center cursor-pointer"
                >
                  <Star
                    className={`w-5 h-5 ${
                      n <= rating ? 'text-amber-500 fill-amber-500' : 'text-cl-muted'
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
              ))}
              <span className="ml-2 font-mono text-sm font-semibold text-cl-ink tabular-nums">
                {rating > 0 ? `${rating} / 5` : 'Pilih bintang'}
              </span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-cl-ink mb-2">Pilih Poin Penilaian Cepat</p>
            <div className="flex flex-wrap gap-2">
              {REVIEW_TAG_CHIPS.map((tag) => {
                const active = selectedTags.includes(tag)
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`min-h-[40px] px-3 py-2 rounded-md border text-xs font-medium cursor-pointer ${
                      active
                        ? 'bg-cl-accent text-cl-on-accent border-cl-accent'
                        : 'bg-cl-muted-surface text-cl-ink border-cl-border hover:bg-cl-tint'
                    }`}
                  >
                    {tag}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label htmlFor="review-text" className="block text-sm font-semibold text-cl-ink mb-2">
              Komentar untuk Mahasiswa Lain (Opsional)
            </label>
            <textarea
              id="review-text"
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Catatan wangi, kerapian setrika, atau ketepatan kurir"
              className="w-full p-3 rounded-lg border border-cl-border bg-cl-surface text-cl-ink placeholder:text-cl-muted text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={rating === 0}
            className={`w-full min-h-[48px] px-5 py-3 rounded-lg text-sm font-medium ${
              rating === 0
                ? 'bg-cl-muted-surface text-cl-muted border border-cl-border cursor-not-allowed'
                : 'bg-cl-accent hover:bg-cl-accent-hover text-cl-on-accent cursor-pointer'
            }`}
          >
            {rating === 0 ? 'Pilih bintang dulu untuk mengirim ulasan' : 'Kirim Ulasan ke Riwayat'}
          </button>
        </form>

        {target && (
          <aside className="md:col-span-5 bg-cl-surface rounded-2xl p-6 border border-cl-border space-y-3">
            <span className="inline-block px-2 py-1 rounded-md bg-cl-tint font-mono text-xs font-medium text-cl-ink tabular-nums">
              {target.id}
            </span>
            <h2 className="text-base font-semibold text-cl-ink">{target.laundryName}</h2>
            <p className="text-xs text-cl-muted">{target.serviceName}</p>
            <p className="text-xs text-cl-muted">{target.createdAt}</p>
            <p className="text-sm font-semibold text-cl-accent-ink font-mono tabular-nums pt-1">
              Total: {formatRupiah(target.totalPrice)}
            </p>
          </aside>
        )}
      </div>
    </div>
  )
}
