import { awards, certifications } from '../data'
import { Heading, Icon, Section } from './ui'

function Thumb({ src, alt, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen({ src, alt })}
      className="group relative block w-full overflow-hidden rounded-xl border border-burgundy-700/10 bg-ivory"
      aria-label={`Perbesar ${alt}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="aspect-[1.414] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-burgundy-950/0 opacity-0 transition-all group-hover:bg-burgundy-950/40 group-hover:opacity-100">
        <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-burgundy-900">
          <Icon name="zoom" className="h-4 w-4" /> Perbesar
        </span>
      </span>
    </button>
  )
}

export default function Certifications({ onOpenImage }) {
  const withImage = certifications.filter((c) => c.image)
  const withoutImage = certifications.filter((c) => !c.image)
  const awardImages = awards.filter((a) => a.image)
  const awardText = awards.filter((a) => !a.image)

  return (
    <Section id="sertifikasi">
      <Heading
        eyebrow="Sertifikasi & Penghargaan"
        title="Kualitas yang teruji dan diakui"
        desc="Kualitas kerja kami didukung sertifikasi ISO 9001, ISO 45001, ISO 14001, dan ISO 41001, serta penerapan SMK3."
      />

      {/* Sertifikasi */}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {withImage.map((c) => (
          <figure key={c.code} className="rounded-2xl border border-burgundy-700/10 bg-white p-4 shadow-soft">
            <Thumb src={c.image} alt={`Sertifikat ${c.code}, ${c.name}`} onOpen={onOpenImage} />
            <figcaption className="flex items-center justify-between gap-3 px-1 pt-4">
              <div>
                <p className="font-serif text-xl font-bold text-burgundy-900">{c.code}</p>
                <p className="text-sm text-ink/65">{c.name}</p>
              </div>
              <Icon name="shield" className="h-7 w-7 shrink-0 text-gold-600" />
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {withoutImage.map((c) => (
          <div
            key={c.code}
            className="flex items-center gap-3 rounded-2xl border border-burgundy-700/10 bg-white px-5 py-4"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
              <Icon name="shield" />
            </span>
            <div>
              <p className="font-semibold text-burgundy-900">{c.code}</p>
              <p className="text-xs text-ink/60">{c.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Penghargaan */}
      <h3 className="mt-16 font-serif text-2xl font-bold text-burgundy-900 sm:text-3xl">Penghargaan</h3>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {awardImages.map((a) => (
          <figure key={a.title} className="rounded-2xl border border-burgundy-700/10 bg-white p-4 shadow-soft">
            <Thumb src={a.image} alt={`${a.title} (${a.year})`} onOpen={onOpenImage} />
            <figcaption className="px-1 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">{a.year}</p>
              <p className="mt-1 font-serif text-xl font-bold leading-snug text-burgundy-900">{a.title}</p>
              <p className="text-sm text-ink/60">{a.by}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{a.desc}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {awardText.map((a) => (
          <div
            key={a.title}
            className="flex items-center gap-4 rounded-2xl border border-gold-500/30 bg-burgundy-900 px-5 py-4 text-ivory"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300">
              <Icon name="award" className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-semibold text-gold-300">{a.year}</p>
              <p className="font-semibold leading-snug">{a.title}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
