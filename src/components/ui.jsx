import { useEffect } from 'react'

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function Section({ id, tone = 'light', className = '', children }) {
  const tones = {
    light: 'bg-ivory',
    blush: 'bg-blush/70 border-y border-burgundy-700/10',
    dark: 'bg-burgundy-950 text-ivory',
  }
  return (
    <section id={id} className={`py-16 sm:py-24 ${tones[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

export function Heading({ eyebrow, title, desc, align = 'left', dark = false }) {
  const center = align === 'center'
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.25em] ${
          dark ? 'text-gold-300' : 'text-gold-700'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 font-serif text-3xl font-bold leading-tight sm:text-[2.6rem] ${
          dark ? 'text-ivory' : 'text-burgundy-900'
        }`}
      >
        {title}
      </h2>
      {desc && (
        <p className={`mt-3 text-[15px] leading-relaxed ${dark ? 'text-ivory/75' : 'text-ink/70'}`}>
          {desc}
        </p>
      )}
    </div>
  )
}

export function Card({ className = '', children, ...rest }) {
  return (
    <div
      className={`rounded-2xl border border-burgundy-700/10 bg-white shadow-soft ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}

/** Pill tabs: scroll horizontally on small screens so they never wrap unevenly. */
export function Tabs({ items, active, onChange, className = '' }) {
  return (
    <div className={`-mx-5 overflow-x-auto px-5 no-scrollbar sm:mx-0 sm:px-0 ${className}`}>
      <div
        role="tablist"
        className="inline-flex min-w-full gap-1 rounded-2xl border border-burgundy-700/10 bg-white p-1.5 shadow-sm sm:min-w-0"
      >
        {items.map((item) => {
          const on = item.key === active
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onChange(item.key)}
              className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                on
                  ? 'bg-burgundy-700 text-ivory shadow'
                  : 'text-burgundy-900/70 hover:bg-burgundy-50 hover:text-burgundy-900'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [image, onClose])

  if (!image) return null
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm animate-fade-up"
    >
      <figure className="relative max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[85vh] w-auto rounded-xl bg-white object-contain shadow-2xl"
        />
        {image.alt && (
          <figcaption className="mt-3 text-center text-sm text-ivory/80">{image.alt}</figcaption>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-burgundy-950 shadow-lg hover:bg-gold-300"
        >
          <Icon name="close" className="h-4 w-4" />
        </button>
      </figure>
    </div>
  )
}

const paths = {
  flow: 'M4 6h10a3 3 0 010 6H8a3 3 0 000 6h12m0 0l-3-3m3 3l-3 3',
  layout: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 6h16M10 11v9',
  cube: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18m8-13.5L12 12 4 7.5',
  coin: 'M12 8c-2.2 0-4 .9-4 2s1.8 2 4 2 4 .9 4 2-1.8 2-4 2m0-8c1.5 0 2.8.4 3.5 1M12 8V6m0 10v2m0-2c-1.5 0-2.8-.4-3.5-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  arrow: 'M5 12h14m-6-6l6 6-6 6',
  mail: 'M4 6h16v12H4V6zm0 0l8 7 8-7',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21zm0-9a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  zoom: 'M11 18a7 7 0 100-14 7 7 0 000 14zm9 2l-4-4m-5-8v6m-3-3h6',
  award: 'M12 15a6 6 0 100-12 6 6 0 000 12zm-3.5 4.5L9 14m6.5 5.5L15 14m-6.5 5.5L12 18l3.5 1.5',
  shield: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zm-3 9l2 2 4-4',
  check: 'M5 12l4 4L19 6',
}

export function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}
