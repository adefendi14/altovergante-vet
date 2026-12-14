import { asset } from '../lib/assets'

const pattern = asset('images/pattern-wallpaper.jpg')

export default function WallpaperSection({ children, className = '', tone = 'cream' }) {
  const base = tone === 'sand' ? 'bg-sand/80' : 'bg-cream'

  return (
    <section className={`relative overflow-hidden ${base} ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage: `url(${pattern})`,
          backgroundSize: '780px auto',
          backgroundPosition: 'center top',
          backgroundRepeat: 'repeat',
        }}
      />
      <div className="relative z-10">{children}</div>
    </section>
  )
}
