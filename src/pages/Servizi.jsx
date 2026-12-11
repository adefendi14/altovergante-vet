import { Link } from 'react-router-dom'
import ImageSlider from '../components/ImageSlider'
import Placeholder from '../components/Placeholder'
import SectionHeader from '../components/SectionHeader'
import WallpaperSection from '../components/WallpaperSection'
import { copy, services } from '../data'

export default function Servizi() {
  const content = copy.services

  return (
    <>
      <WallpaperSection>
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <SectionHeader kicker={content.kicker} title={content.title} lead={content.lead} align="center" />
        </div>
      </WallpaperSection>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-12 md:space-y-20 md:px-8 md:py-20">
          {services.map((service, index) => {
            const imageLeft = index % 2 === 0
            const slides = service.images?.length ? service.images : service.image ? [service.image] : []
            const ratio = service.imageRatio || '4 / 3'

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28 grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
              >
                <div className={imageLeft ? 'lg:order-1' : 'lg:order-2'}>
                  {slides.length > 1 ? (
                    <ImageSlider images={slides} alt={service.title} ratio={ratio} />
                  ) : (
                    <Placeholder
                      label={service.title}
                      src={slides[0]}
                      alt={service.title}
                      ratio={ratio}
                      className="group"
                    />
                  )}
                </div>

                <div className={imageLeft ? 'lg:order-2' : 'lg:order-1'}>
                  <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-[2.1rem]">
                    {service.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-ink/70">{service.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-gold/35 bg-sand/70 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-ink/65"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contatti"
                    className="mt-7 inline-flex items-center justify-center rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bordeaux"
                  >
                    {copy.cta.quote}
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
