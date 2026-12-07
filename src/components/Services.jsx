import { services } from '../data'
import { Heading, Icon, Section } from './ui'

export default function Services() {
  return (
    <Section id="layanan" tone="blush">
      <Heading
        eyebrow="Layanan"
        title="Apa yang kami kerjakan"
        desc="Empat layanan inti yang saling terhubung, dari membaca aliran material sampai menghitung dampaknya dalam rupiah."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <article
            key={s.title}
            className="group relative rounded-2xl border border-burgundy-700/10 bg-white p-6 shadow-soft transition-transform hover:-translate-y-1"
          >
            <span className="absolute right-5 top-5 font-serif text-lg font-bold text-burgundy-900/15">
              0{i + 1}
            </span>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-burgundy-700 text-gold-300">
              <Icon name={s.icon} className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-serif text-xl font-bold leading-snug text-burgundy-900">
              {s.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.desc}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
