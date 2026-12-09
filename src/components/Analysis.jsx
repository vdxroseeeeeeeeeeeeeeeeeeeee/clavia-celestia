import { useState } from 'react'
import { workflow } from '../data'
import { Card, Heading, Section, Tabs } from './ui'

const tabs = [
  { key: 'metode', label: 'Metode & Jenis Layout' },
]

function Metode() {
  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2">
        <Card className="p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-700">Sistem Persediaan</p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-burgundy-900">FIFO & Make to Stock</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">
            <strong>FIFO (First-In, First-Out)</strong> memastikan besi hollow, plat besi, dan varnish
            yang masuk lebih awal digunakan lebih dulu sehingga terhindar dari korosi dan penurunan
            kualitas.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/75">
            <strong>Make to Stock (MTS)</strong> sesuai karena Pull Up Bar dan Twist Mini Stepper
            adalah produk standar berdesain tetap, sehingga stok di warehouse terjaga dan jadwal
            produksi stabil.
          </p>
        </Card>
        <Card className="p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-700">Jenis Tata Letak</p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-burgundy-900">Combination Layout</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">
            <strong>Process layout</strong> di area produksi komponen (pemotongan, pengelasan,
            pengecatan) karena mesinnya dipakai bersama oleh kedua produk.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/75">
            <strong>Product layout</strong> di area perakitan yang urutannya tetap, sehingga aliran
            material lurus, jarak perpindahan pendek, dan mutu lebih mudah dikendalikan.
          </p>
        </Card>
      </div>

      <Card className="p-6 sm:p-7">
        <h3 className="font-serif text-2xl font-bold text-burgundy-900">Alur Perancangan Metode Konvensional</h3>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map(([title, desc], i) => (
            <li key={title} className="rounded-xl border border-burgundy-700/10 bg-ivory p-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-burgundy-700 text-xs font-bold text-gold-300">
                  {i + 1}
                </span>
                <h4 className="text-sm font-semibold text-burgundy-900">{title}</h4>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink/70">{desc}</p>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  )
}

const panels = { metode: Metode }

export default function Analysis() {
  const [active, setActive] = useState('metode')
  const Panel = panels[active]
  return (
    <Section id="analisis" tone="blush">
      <Heading
        eyebrow="Metodologi & Hasil"
        title="Metode, hasil OMH, dan evaluasi rancangan"
        desc="Ringkasan teknis proyek: pendekatan tata letak, ongkos material handling, lima indeks evaluasi, dan simulasi penghematan."
      />
      <Tabs items={tabs} active={active} onChange={setActive} className="mt-8" />
      <div key={active} className="mt-6 animate-fade-up">
        <Panel />
      </div>
    </Section>
  )
}
