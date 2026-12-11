import { useEffect, useState } from 'react'

export default function ImageSlider({
  images,
  alt,
  ratio = '4 / 3',
  className = '',
  interval = 4000,
}) {
  const slides = (images || []).filter(Boolean)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const slideKey = slides.join('|')

  useEffect(() => {
    setIndex(0)
  }, [slideKey])

  useEffect(() => {
    if (slides.length < 2 || paused) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, interval)
    return () => window.clearInterval(timer)
  }, [slides.length, paused, interval, slideKey])

  if (slides.length === 0) return null

  const go = (next) => {
    setIndex((current) => (current + next + slides.length) % slides.length)
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-sand ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: ratio }}>
        {slides.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${alt} — foto ${i + 1}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-ink shadow-sm transition hover:bg-cream"
            aria-label="Foto precedente"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-ink shadow-sm transition hover:bg-cream"
            aria-label="Foto successiva"
          >
            ›
          </button>
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {slides.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-5 bg-cream' : 'w-1.5 bg-cream/55'
                }`}
                aria-label={`Vai alla foto ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
