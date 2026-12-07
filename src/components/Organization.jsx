import { useState } from 'react'
import { divisions, images, leaders } from '../data'
import { Card, Heading, Icon, Section } from './ui'

function Detail({ label, children }) {
  return (
    <div className="grid grid-cols-[92px_1fr] gap-2 text-sm">
      <dt className="text-ink/50">{label}</dt>
      <dd className="text-ink/85">{children}</dd>
    </div>
  )
}

function Leaders() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {leaders.map((p) => (
        <Card key={p.name} className="flex flex-col gap-6 p-6 sm:flex-row sm:p-7">
          <img
            src={p.photo}
            alt={p.name}
            className="mx-auto h-44 w-36 shrink-0 rounded-xl border-2 border-gold-500/50 object-cover object-top sm:mx-0"
          />
          <div className="flex-1 text-center sm:text-left">
            <span className="inline-block rounded-full bg-burgundy-700 px-3 py-1 text-xs font-semibold text-ivory">
              {p.role}
            </span>
            <h3 className="mt-2 font-serif text-2xl font-bold text-burgundy-900">{p.name}</h3>
            <dl className="mt-3 space-y-1.5 text-left">
              <Detail label="TTL">{p.ttl}</Detail>
              <Detail label="Pendidikan">
                {p.edu.map((e) => (
                  <span key={e} className="block">{e}</span>
                ))}
              </Detail>
              <Detail label="Alamat">{p.addr}</Detail>
              <Detail label="Email">
                <a href={`mailto:${p.email}`} className="break-all text-burgundy-700 hover:underline">
                  {p.email}
                </a>
              </Detail>
            </dl>
          </div>
        </Card>
      ))}
    </div>
  )
}

export default function Organization({ onOpenImage }) {
  const [active, setActive] = useState(0)
  const current = divisions[active]

  return (
    <Section id="organisasi" tone="blush">
      <Heading
        eyebrow="Pimpinan & Organisasi"
        title="Tim di balik setiap rancangan"
        desc="Perusahaan dipimpin oleh Direktur dan Wakil Direktur, dengan 9 divisi yang saling mendukung."
      />

      <div className="mt-10">
        <Leaders />
      </div>

      <div className="mt-14 grid items-start gap-8 lg:grid-cols-12">
        {/* Bagan SO */}
        <div className="lg:col-span-5">
          <h3 className="font-serif text-2xl font-bold text-burgundy-900">Struktur Organisasi</h3>
          <p className="mt-1 text-sm text-ink/65">Ketuk bagan untuk melihat ukuran penuh.</p>
          <button
            type="button"
            onClick={() => onOpenImage({ src: images.so, alt: 'Struktur Organisasi PT Clavia Celestia Company' })}
            className="group relative mt-4 block w-full overflow-hidden rounded-2xl border border-burgundy-700/10 bg-white p-2 shadow-soft"
          >
            <img
              src={images.so}
              alt="Struktur Organisasi PT Clavia Celestia Company"
              loading="lazy"
              className="w-full rounded-xl"
            />
            <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-burgundy-900 shadow">
              <Icon name="zoom" className="h-4 w-4" /> Perbesar
            </span>
          </button>
        </div>

        {/* Divisi interaktif */}
        <div className="lg:col-span-7">
          <h3 className="font-serif text-2xl font-bold text-burgundy-900">9 Divisi</h3>
          <p className="mt-1 text-sm text-ink/65">Pilih divisi untuk melihat personelnya.</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {divisions.map((d, i) => (
              <button
                key={d.name}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  i === active
                    ? 'border-burgundy-700 bg-burgundy-700 text-ivory'
                    : 'border-burgundy-700/15 bg-white text-burgundy-900/80 hover:border-gold-500'
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>

          <div key={active} className="mt-5 grid gap-4 sm:grid-cols-2 animate-fade-up">
            {current.members.map((m) => (
              <Card key={m.name} className="p-5">
                <span className="inline-block rounded-full bg-gold-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-gold-800">
                  {m.role} {current.name}
                </span>
                <h4 className="mt-2 font-serif text-xl font-bold text-burgundy-900">{m.name}</h4>
                <dl className="mt-3 space-y-1.5">
                  <Detail label="TTL">{m.ttl}</Detail>
                  <Detail label="Pendidikan">{m.edu}</Detail>
                  <Detail label="Alamat">{m.addr}</Detail>
                  <Detail label="Email">
                    <a href={`mailto:${m.email}`} className="break-all text-burgundy-700 hover:underline">
                      {m.email}
                    </a>
                  </Detail>
                </dl>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
