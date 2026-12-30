import { Link } from 'react-router-dom'
import {
  company,
  companyStats,
  copy,
  openingHours,
  preventionPaths,
  services,
  specialties,
  staff,
  strengths,
} from '../data'
import Placeholder from './Placeholder'
import SectionHeader from './SectionHeader'
import WallpaperSection from './WallpaperSection'

export function AboutPreview() {
  const content = copy.homeAbout
  const about = copy.about

  return (
    <section className="bg-sand/70">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-20 text-left md:px-8 md:py-28 lg:grid-cols-2 lg:gap-16">
        <Placeholder
          label={about.imageAlt}
          src={about.imageSrc}
          alt={about.imageAlt}
          ratio="4 / 3"
          className="group"
        />
        <div className="text-left">
          <SectionHeader kicker={content.kicker} title={content.title} align="left" />
          <p className="mt-6 text-left leading-relaxed text-ink/70">{about.p1}</p>
          <p className="mt-4 text-left leading-relaxed text-ink/70">
            {about.p2Before}
            <strong className="font-semibold text-ink">{about.p2Strong}</strong>
            {about.p2After}
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/10 pt-8 text-left">
            {companyStats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink/45">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-2xl font-semibold text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <Link
            to="/la-clinica"
            className="mt-8 inline-flex text-sm font-semibold text-terracotta transition-colors duration-300 hover:text-ink"
          >
            Scopri la clinica →
          </Link>
        </div>
      </div>
    </section>
  )
}

export function SpecialtiesPreview() {
  const content = copy.specialties

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeader kicker={content.kicker} title={content.title} lead={content.lead} />
        <div className="mt-12 flex flex-wrap gap-3">
          {specialties.map((item) => (
            <Link
              key={item.id}
              to="/servizi"
              className="rounded-full border border-ink/8 bg-sand px-4 py-2 text-sm font-medium text-ink/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-terracotta"
            >
              {item.name}
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/servizi"
            className="inline-flex items-center justify-center rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-terracotta"
          >
            {content.viewAll}
          </Link>
        </div>
      </div>
    </section>
  )
}

export function ServicesPreview() {
  const content = copy.services

  return (
    <WallpaperSection tone="sand">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeader kicker={content.kicker} title={content.title} lead={content.lead} align="center" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.slice(0, 4).map((service) => (
            <article key={service.id} className="rounded-2xl border border-ink/8 bg-cream px-7 py-8">
              <h3 className="text-2xl font-semibold text-ink">{service.title}</h3>
              <p className="mt-3 line-clamp-4 leading-relaxed text-ink/70">{service.description}</p>
              <ul className="mt-5 space-y-1.5 text-sm text-ink/65">
                {service.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-gold" aria-hidden="true">
                      ·
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/servizi"
            className="inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bordeaux"
          >
            {content.viewAll}
          </Link>
        </div>
      </div>
    </WallpaperSection>
  )
}

export function StaffPreview() {
  const content = copy.staff

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeader kicker={content.kicker} title={content.title} lead={content.lead} align="center" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {staff.slice(0, 3).map((member) => (
            <article key={member.id} className="overflow-hidden rounded-2xl border border-ink/8 bg-sand">
              <Placeholder
                label={member.name}
                src={member.image}
                alt={member.name}
                ratio="4 / 5"
                rounded="rounded-none"
                className="group"
              />
              <div className="p-5">
                <h3 className="text-lg font-semibold text-ink">{member.name}</h3>
                <p className="mt-1 text-sm text-ink/55">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/staff"
            className="inline-flex items-center justify-center rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-terracotta"
          >
            {content.viewAll}
          </Link>
        </div>
      </div>
    </section>
  )
}

export function StrengthsSection() {
  const content = copy.strengths

  return (
    <section className="bg-sand/80">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeader kicker={content.kicker} title={content.title} align="center" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((item) => (
            <article key={item.id} className="rounded-2xl border border-ink/8 bg-cream px-5 py-6">
              <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PreventionPreview() {
  const content = copy.prevention

  return (
    <WallpaperSection>
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeader kicker={content.kicker} title={content.title} lead={content.lead} align="center" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {preventionPaths.slice(0, 3).map((path) => (
            <article
              key={path.id}
              className="overflow-hidden rounded-2xl border border-ink/8 bg-cream/90 backdrop-blur-[1px]"
            >
              <Placeholder
                label={path.title}
                src={path.image}
                alt={path.title}
                ratio="16 / 10"
                rounded="rounded-none"
                className="group"
              />
              <div className="px-6 py-6">
                <h3 className="text-xl font-semibold text-ink">{path.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{path.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/prevenzione"
            className="inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bordeaux"
          >
            {content.viewAll}
          </Link>
        </div>
      </div>
    </WallpaperSection>
  )
}

export function HoursPreview() {
  const content = copy.hours

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold">
          {content.kicker}
        </p>
        <div className="mt-3 h-px w-10 bg-gold/70" />
        <dl className="mt-10 grid gap-4 md:grid-cols-2">
          {openingHours.map((slot) => (
            <div key={slot.days} className="rounded-2xl border border-ink/8 bg-sand px-6 py-5">
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink/45">
                {slot.days}
              </dt>
              <dd className="mt-2 text-xl font-semibold text-ink">{slot.hours}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-ink/60">
          {company.address}, {company.city}
        </p>
      </div>
    </section>
  )
}


export function CtaBanner() {
  const content = copy.cta
  const phoneHref = `tel:${company.phone.replace(/\s/g, '')}`
  const waHref = `https://wa.me/${company.phone.replace(/\D/g, '')}`

  return (
    <section className="overflow-x-hidden bg-bordeaux text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-10 md:px-8">
        <div className="min-w-0 flex-1">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{content.title}</h2>
          <p className="mt-3 max-w-xl text-cream/65">{content.lead}</p>
        </div>
        <div className="flex w-full flex-wrap gap-3 lg:w-auto lg:justify-end">
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center rounded-full border border-cream/25 px-5 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-cream sm:px-6 sm:py-3.5"
          >
            {company.phone}
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-cream/25 px-5 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-cream sm:px-6 sm:py-3.5"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
