import { useEffect, useId } from 'react'

export default function GalleryLightbox({ items, index, onClose, onPrev, onNext }) {
  const titleId = useId()
  const open = index != null && index >= 0
  const photo = open ? items[index] : null

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, onPrev, onNext])

  if (!open || !photo) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/88 p-4 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <button
        type="button"
        className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-ink/40 text-cream transition-colors duration-200 hover:bg-cream/15"
        aria-label="Chiudi galleria"
        onClick={onClose}
      >
        <span aria-hidden="true" className="text-xl leading-none">
          ×
        </span>
      </button>

      <button
        type="button"
        className="absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 bg-ink/40 text-cream transition-colors duration-200 hover:bg-cream/15 md:left-6"
        aria-label="Foto precedente"
        onClick={(event) => {
          event.stopPropagation()
          onPrev()
        }}
      >
        <span aria-hidden="true">‹</span>
      </button>

      <button
        type="button"
        className="absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 bg-ink/40 text-cream transition-colors duration-200 hover:bg-cream/15 md:right-6"
        aria-label="Foto successiva"
        onClick={(event) => {
          event.stopPropagation()
          onNext()
        }}
      >
        <span aria-hidden="true">›</span>
      </button>

      <div
        className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          className="max-h-[min(58vh,760px)] w-auto max-w-full rounded-2xl object-contain shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] md:max-h-[min(72vh,760px)]"
        />

        <div className="mt-3 w-full max-w-md md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:flex md:justify-center md:p-5">
          <div className="rounded-2xl border border-ink/8 bg-cream/95 px-5 py-4 shadow-[0_18px_40px_-24px_rgba(26,22,21,0.55)] backdrop-blur-sm md:pointer-events-auto">
            <p id={titleId} className="text-sm font-semibold text-ink">
              {photo.caption}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink/60">{photo.description}</p>
            <p className="mt-2 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-ink/40">
              {index + 1} / {items.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
