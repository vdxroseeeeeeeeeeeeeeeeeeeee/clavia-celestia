import { company, nav } from '../data'
import { Container } from './ui'

export default function Footer() {
  return (
    <footer className="bg-burgundy-950 py-12 text-ivory/80">
      <Container className="grid gap-8 text-sm md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-bold tracking-[0.12em] text-gold-300">CLAVIA CELESTIA</p>
          <p className="mt-2 text-xs leading-relaxed text-ivory/60">{company.address}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">Navigasi</p>
          <div className="mt-3 grid grid-cols-2 gap-1.5 text-xs">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="hover:text-gold-300">
                {n.label}
              </a>
            ))}
          </div>
        </div>
        <div className="md:text-right">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">Kontak</p>
          <p className="mt-3 text-xs">{company.email}</p>
          <p className="text-xs">{company.phone}</p>
          <p className="mt-4 text-xs text-ivory/45">
            © {new Date().getFullYear()} {company.name}
          </p>
        </div>
      </Container>
    </footer>
  )
}
