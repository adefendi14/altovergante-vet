import { Link } from 'react-router-dom'
import ImageSlider from '../components/ImageSlider'
import SectionHeader from '../components/SectionHeader'
import WallpaperSection from '../components/WallpaperSection'
import { asset } from '../lib/assets'
import { copy, degenzaPoints } from '../data'

const degenzaAreas = [
  {
    title: 'Degenza cani',
    kicker: 'Cani',
    description:
      'Locale dedicato alla degenza cani, con gabbie su misura per ogni taglia e accesso diretto al giardino.',
    details: [
      'Gabbie su misura per cani di ogni taglia',
      'Grande vasca di lavaggio in acciaio inox',
      'Accesso diretto al giardino dalle porte-finestre',
    ],
    images: [
      asset('images/services/degenza-cani/01-gabbie.jpg'),
      asset('images/services/degenza-cani/02-vasca.jpg'),
      asset('images/services/degenza-cani/03-ingresso.jpg'),
    ],
    alt: 'Degenza cani della clinica',
  },
  {
    title: 'Degenza gatti',
    kicker: 'Gatti',
    description:
      'Area separata e dedicata ai gatti, pensata per comfort, igiene e un ambiente più sereno durante il ricovero.',
    details: [
      'Gabbie dedicate, separate dalla degenza cani',
      'Spazio raccolto per ridurre lo stress',
      'Vasca inox per lavaggi medicati quando serve',
    ],
    images: [
      asset('images/services/degenza-gatti/01-gabbie.jpg'),
      asset('images/services/degenza-gatti/02-vasca.jpg'),
      asset('images/services/degenza-gatti/03-ingresso.jpg'),
    ],
    alt: 'Degenza gatti della clinica',
  },
]

export default function Degenza() {
  const content = copy.degenza

  return (
    <>
      <WallpaperSection>
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <SectionHeader kicker={content.kicker} title={content.title} lead={content.lead} />
        </div>
      </WallpaperSection>

      <section className="bg-sand/70">
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-12 md:space-y-24 md:px-8 md:py-20">
          {degenzaAreas.map((area, index) => (
            <article
              key={area.title}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                index % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
              }`}
            >
              <ImageSlider images={area.images} alt={area.alt} ratio="4 / 3" />
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-terracotta">
                  {area.kicker}
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-ink md:text-4xl">{area.title}</h2>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/75">{area.description}</p>
                <ul className="mt-6 space-y-3">
                  {area.details.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/70">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          <div className="mx-auto max-w-3xl border-t border-ink/10 pt-12">
            <p className="text-[1.05rem] leading-relaxed text-ink/75">
              Nella clinica abbiamo due degenze, una per cani e una per gatti. In entrambe c’è una
              vasca in acciaio inox dove possiamo lavare comodamente i nostri amici in caso di
              necessità, come lavaggi medicati prima di chirurgie o semplicemente per mantenerli
              puliti durante i ricoveri.
            </p>
            <p className="mt-4 leading-relaxed text-ink/70">
              Essendo una clinica diurna ci occupiamo prevalentemente di day hospital. Nel caso di
              chirurgie complesse ed urgenti da effettuare nel pomeriggio siamo in grado di fermarci
              la notte per seguire al meglio il paziente che lo necessita.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeader
            kicker="Organizzazione"
            title="Cosa caratterizza il servizio"
            align="center"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {degenzaPoints.map((item) => (
              <article key={item.title} className="rounded-2xl border border-ink/8 bg-sand px-6 py-6">
                <h2 className="text-xl font-semibold text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/contatti"
              className="inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bordeaux"
            >
              {copy.cta.quote}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
