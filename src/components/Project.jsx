import { useState } from 'react'
import { products, project } from '../data'
import { Card, Heading, Section, Tabs } from './ui'

function ComponentTable({ rows }) {
  return (
    <div className="max-h-[440px] overflow-auto rounded-xl border border-burgundy-700/10 thin-scrollbar">
      <table className="w-full text-left text-sm">
        <thead className="sticky top-0 bg-burgundy-900 text-ivory">
          <tr>
            <th className="w-32 px-4 py-3 font-semibold">Kode</th>
            <th className="px-4 py-3 font-semibold">Nama Komponen</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-burgundy-700/5">
          {rows.map(([code, name]) => (
            <tr key={code} className="odd:bg-ivory/70">
              <td className="px-4 py-2.5 font-mono text-xs font-semibold text-burgundy-700">{code}</td>
              <td className="px-4 py-2.5 text-ink/85">{name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Project({ onOpenImage }) {
  const [active, setActive] = useState(products[0].key)
  const p = products.find((x) => x.key === active)

  return (
    <Section id="proyek">
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Heading eyebrow="Proyek Klien" title="Perancangan fasilitas produksi alat kebugaran" />
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/75">{project.intro}</p>
        </div>
        <div className="grid grid-cols-3 gap-3 lg:col-span-5">
          {products.map((x) => (
            <div key={x.key} className="rounded-2xl border border-burgundy-700/10 bg-white p-4 text-center">
              <p className="font-serif text-3xl font-bold text-burgundy-900">{x.rows.length}</p>
              <p className="mt-0.5 text-[11px] leading-tight text-ink/60">{x.tab}</p>
            </div>
          ))}
        </div>
      </div>

      <Card className="mt-10 p-4 sm:p-7">
        <Tabs
          items={products.map((x) => ({ key: x.key, label: `${x.tab} (${x.rows.length})` }))}
          active={active}
          onChange={setActive}
        />

        <div key={p.key} className="mt-6 grid items-start gap-8 lg:grid-cols-12 animate-fade-up">
          <div className={p.image ? 'lg:col-span-5' : 'lg:col-span-12'}>
            {p.image && (
              <button
                type="button"
                onClick={() => onOpenImage({ src: p.image, alt: p.title })}
                className="flex h-72 w-full items-center justify-center rounded-2xl border border-burgundy-700/10 bg-white p-4"
              >
                <img src={p.image} alt={p.title} className="max-h-full max-w-full object-contain" />
              </button>
            )}
            <h3 className={`font-serif text-2xl font-bold text-burgundy-900 ${p.image ? 'mt-5' : ''}`}>
              {p.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{p.desc}</p>
          </div>
          <div className={p.image ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <ComponentTable rows={p.rows} />
          </div>
        </div>
      </Card>
    </Section>
  )
}
