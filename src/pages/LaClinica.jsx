import { useState } from 'react'
import { Link } from 'react-router-dom'
import GalleryLightbox from '../components/GalleryLightbox'
import Placeholder from '../components/Placeholder'
import SectionHeader from '../components/SectionHeader'
import WallpaperSection from '../components/WallpaperSection'
import {
  aboutGallery,
  clinicSpaces,
  companyStats,
  companyValues,
  copy,
} from '../data'

export default function LaClinica() {
  const content = copy.about
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const closeLightbox = () => setLightboxIndex(null)
  const showPrev = () => {
    setLightboxIndex((current) => {
      if (current == null) return current
      let next = current
      for (let step = 0; step < aboutGallery.length; step += 1) {
        next = (next - 1 + aboutGallery.length) % aboutGallery.length
        if (aboutGallery[next].src) return next
      }
      return current
    })
  }
  const showNext = () => {
    setLightboxIndex((current) => {
      if (current == null) return current
      let next = current
      for (let step = 0; step < aboutGallery.length; step += 1) {
        next = (next + 1) % aboutGallery.length
        if (aboutGallery[next].src) return next
      }
      return current
    })
  }

  return (
    <>
            <section className="bg-sand/70">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
            <div className="flex flex-col gap-4">
              <SectionHeader kicker={content.kicker} title={content.title} />
              <Placeholder
                label={content.imageAlt}
                src={content.imageSrc}
                alt={content.imageAlt}
                ratio="auto"
                className="group min-h-[16rem] flex-1"
              />
            </div>

            <div className="flex flex-col justify-center">
              {content.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className={`leading-relaxed ${index === 0 ? 'text-[1.05rem] text-ink/75' : 'mt-4 text-ink/70'}`}
                >
                  {paragraph}
                </p>
              ))}
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-ink/10 pt-6">
                {companyStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink/45">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 text-2xl font-semibold text-ink">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3 md:px-8 md:py-20">
          {aboutGallery.map((photo, index) => (
            <figure key={photo.caption}>
              {photo.src ? (
                <button
                  type="button"
                  className="block w-full cursor-zoom-in text-left"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Apri galleria: ${photo.caption}`}
                >
                  <Placeholder
                    label={photo.alt}
                    src={photo.src}
                    alt={photo.alt}
                    ratio="4 / 3"
                    className="group"
                  />
                </button>
              ) : (
                <Placeholder label={photo.alt} src={photo.src} alt={photo.alt} ratio="4 / 3" />
              )}
              <figcaption className="mt-3">
                <p className="text-sm font-semibold text-ink">{photo.caption}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/60">{photo.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeader
            kicker="Ambienti"
            title="Organizzazione della struttura"
            lead="Dal parcheggio al giardino, ogni spazio è pensato per accogliere e curare al meglio."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {clinicSpaces.map((item) => (
              <article key={item.title} className="rounded-2xl border border-ink/8 bg-sand px-6 py-6">
                <h2 className="text-xl font-semibold text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WallpaperSection tone="sand">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeader kicker={copy.values.kicker} title={copy.values.title} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((item) => (
              <article key={item.name} className="rounded-2xl border border-ink/8 bg-cream/90 px-5 py-6">
                <h3 className="text-lg font-semibold text-ink">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              to="/contatti"
              className="inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bordeaux"
            >
              {copy.cta.quote}
            </Link>
            <Link
              to="/degenza"
              className="inline-flex items-center justify-center rounded-full border border-ink/15 bg-cream/80 px-6 py-3 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-terracotta"
            >
              {copy.degenza.viewAll}
            </Link>
          </div>
        </div>
      </WallpaperSection>

      <GalleryLightbox
        items={aboutGallery}
        index={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
      />
    </>
  )
}
