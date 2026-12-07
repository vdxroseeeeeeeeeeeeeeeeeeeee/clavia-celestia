import { useEffect, useState } from 'react'
import { company, images, nav } from '../data'
import { Container, Icon } from './ui'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors ${
        scrolled ? 'border-burgundy-700/10 bg-ivory/90' : 'border-transparent bg-ivory/70'
      }`}
    >
      <Container className="flex h-16 items-center justify-between sm:h-[72px]">
        <a href="#beranda" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={images.logo}
            alt="Logo PT Clavia Celestia Company"
            className="h-10 w-10 rounded-lg border border-burgundy-700/10 bg-white object-contain p-0.5"
          />
          <span className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-[0.14em] text-burgundy-900">
              CLAVIA CELESTIA
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-700">
              Company
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink/70 transition-colors hover:bg-burgundy-50 hover:text-burgundy-800"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${company.email}`}
            className="hidden rounded-xl bg-burgundy-700 px-4 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-burgundy-900 sm:inline-flex"
          >
            Konsultasi
          </a>
          <button
            type="button"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-xl border border-burgundy-700/15 bg-white p-2.5 text-burgundy-900 lg:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </Container>

      {open && (
        <div className="border-t border-burgundy-700/10 bg-ivory lg:hidden animate-fade-up">
          <Container className="grid gap-1 py-3">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink/80 hover:bg-burgundy-50"
              >
                {n.label}
              </a>
            ))}
          </Container>
        </div>
      )}
    </header>
  )
}
