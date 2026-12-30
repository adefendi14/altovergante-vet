import { Link } from 'react-router-dom'
import { company } from '../data'
import { asset } from '../lib/assets'

export default function Logo({ onClick, tone = 'dark' }) {
  const taglineClass = tone === 'light' ? 'text-cream/50' : 'text-ink/55'

  if (tone === 'light') {
    return (
      <Link
        to="/"
        onClick={onClick}
        aria-label="Clinica Veterinaria Alto Vergante"
        className="group inline-flex"
      >
        <span className="inline-flex rounded-2xl bg-cream px-4 py-3">
          <img
            src={asset('logo.svg')}
            alt="Clinica Veterinaria Alto Vergante"
            className="h-36 w-auto object-contain transition-opacity duration-300 group-hover:opacity-85"
            width={374}
            height={496}
          />
        </span>
      </Link>
    )
  }

  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3">
      <img
        src={asset('logo-mark.svg')}
        alt=""
        className="h-11 w-auto shrink-0 object-contain bg-transparent transition-opacity duration-300 group-hover:opacity-85 sm:h-12"
        width={366}
        height={338}
      />
      <span className="flex flex-col items-start leading-none">
        <span className={`text-[0.95rem] font-semibold tracking-tight ${tone === 'light' ? 'text-cream' : 'text-ink'}`}>
          {company.name}
        </span>
        <span className={`mt-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] ${taglineClass}`}>
          {company.tagline}
        </span>
      </span>
    </Link>
  )
}
