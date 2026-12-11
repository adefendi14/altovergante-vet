import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { copy } from '../data'
import { asset } from '../lib/assets'

export default function Hero() {
  const content = copy.hero
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const videoSrc = asset('videos/hero.mp4')

  useEffect(() => {
    const timer = requestAnimationFrame(() => setLoaded(true))
    return () => cancelAnimationFrame(timer)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true
    video.playsInline = true
    video.loop = true

    const markReady = () => setVideoReady(true)

    const tryPlay = async () => {
      try {
        await video.play()
        markReady()
      } catch {
        // Retry once the browser allows media after interaction / visibility.
      }
    }

    const onCanPlay = () => {
      markReady()
      tryPlay()
    }

    tryPlay()
    video.addEventListener('loadeddata', onCanPlay)
    video.addEventListener('canplay', onCanPlay)
    video.addEventListener('playing', markReady)

    const onVisibility = () => {
      if (document.visibilityState === 'visible') tryPlay()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      video.removeEventListener('loadeddata', onCanPlay)
      video.removeEventListener('canplay', onCanPlay)
      video.removeEventListener('playing', markReady)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = sectionRef.current?.offsetHeight ?? window.innerHeight
      setScrollProgress(Math.min(window.scrollY / heroHeight, 1))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const contentOpacity = 1 - scrollProgress * 0.85
  const mediaScale = 1 + scrollProgress * 0.08

  return (
    <section
      ref={sectionRef}
      className="relative h-[calc(50svh-1.75rem)] min-h-[16rem] overflow-hidden md:h-[calc(50svh-2.375rem)] md:min-h-[20rem]"
    >
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `scale(${mediaScale})` }}
      >
        <div className="absolute inset-0 bg-sand">
          {/* Poster fallback while the loop loads */}
          <img
            src={content.imageSrc}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover object-[center_55%] transition-opacity duration-700 ${
              videoReady ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover object-[center_55%] transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            controls={false}
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/25" />
      </div>

      <div
        className="relative z-10 flex h-full flex-col justify-end px-4 pb-8 pt-12 sm:px-5 sm:pb-10 sm:pt-16 md:px-8 md:pb-12"
        style={{ opacity: contentOpacity }}
      >
        <div className="mx-auto w-full max-w-6xl">
          <p
            className={`inline-flex items-center gap-2 rounded-full border border-cream/25 bg-cream/10 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cream/85 backdrop-blur-sm transition-all duration-1000 ease-out ${
              loaded ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: '120ms' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {content.kicker}
          </p>

          <h1
            className={`mt-4 max-w-4xl text-balance text-[1.85rem] font-semibold leading-[1.12] tracking-tight text-cream sm:mt-6 sm:text-5xl lg:text-[3.6rem] transition-all duration-1000 ease-out ${
              loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: '260ms' }}
          >
            {content.title}
          </h1>

          <p
            className={`mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-cream/75 sm:mt-6 sm:text-[1.02rem] transition-all duration-1000 ease-out ${
              loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            {content.lead}
          </p>

          <div
            className={`mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3 transition-all duration-1000 ease-out ${
              loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: '540ms' }}
          >
            <Link
              to="/servizi"
              className="inline-flex items-center justify-center rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bordeaux sm:px-6 sm:py-3"
            >
              {content.ctaProducts}
            </Link>
            <Link
              to="/contatti"
              className="inline-flex items-center justify-center rounded-full border border-cream/30 bg-cream/10 px-5 py-2.5 text-sm font-semibold text-cream backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent sm:px-6 sm:py-3"
            >
              {content.ctaQuote}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
