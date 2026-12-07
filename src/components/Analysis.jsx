import { useState } from 'react'
import { OMH_TOTAL, formatIDR, omhAreas, workflow } from '../data'
import { Card, Heading, Section, Tabs } from './ui'

const tabs = [
  { key: 'metode', label: 'Metode & Jenis Layout' },
  { key: 'omh', label: 'Hasil OMH' },
  { key: 'evaluasi', label: 'Evaluasi Template' },
  { key: 'simulasi', label: 'Simulasi Penghematan' },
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

function Omh() {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="flex flex-col justify-between rounded-2xl border border-gold-500/30 bg-gradient-to-br from-burgundy-800 to-burgundy-950 p-7 text-ivory shadow-soft lg:col-span-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Total OMH</p>
          <p className="mt-3 font-serif text-4xl font-bold text-gold-300 sm:text-[2.6rem]">
            {formatIDR(OMH_TOTAL)}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ivory/80">
            Nilai ini wajar dan efisien karena jarak antar-area sudah diminimalkan berdasarkan
            keterkaitan aktivitas dan intensitas perpindahan material.
          </p>
        </div>
        <p className="mt-6 border-t border-ivory/15 pt-4 text-xs text-gold-300">
          Storage I · Storage II · Warehouse
        </p>
      </div>

      <Card className="p-6 sm:p-8 lg:col-span-8">
        <div className="space-y-6">
          {omhAreas.map((a) => (
            <div key={a.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="font-semibold text-burgundy-900">{a.name}</span>
                <span className="font-serif text-xl font-bold text-burgundy-800">
                  {formatIDR(a.value)}{' '}
                  <span className="font-sans text-xs font-medium text-ink/55">
                    ({a.pct.toString().replace('.', ',')}%)
                  </span>
                </span>
              </div>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-burgundy-100">
                <div className={`h-full rounded-full ${a.color}`} style={{ width: `${a.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-7 border-t border-burgundy-700/10 pt-5 text-sm leading-relaxed text-ink/75">
          OMH Storage I dan Storage II relatif seimbang karena keduanya melayani aliran bahan baku dan
          komponen dengan frekuensi tinggi ke area produksi. OMH Warehouse paling rendah karena hanya
          memindahkan produk jadi dengan intensitas yang lebih kecil.
        </p>
      </Card>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between border-b border-burgundy-700/5 py-1.5 text-sm last:border-0">
      <span className="text-ink/70">{label}</span>
      <strong className="text-burgundy-900">{value}</strong>
    </div>
  )
}

function Evaluasi() {
  const box = 'rounded-xl border border-burgundy-700/10 bg-ivory p-5'
  const label = 'text-xs font-semibold uppercase tracking-wider text-gold-700'
  return (
    <Card className="p-6 sm:p-8">
      <h3 className="font-serif text-2xl font-bold text-burgundy-900">
        Evaluasi Template 2D (AutoCAD) & 3D (SketchUp)
      </h3>
      <p className="mt-1 text-sm text-ink/70">
        Lima indeks untuk mengukur efektivitas ruang dan pemindahan bahan pada rancangan.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className={box}>
          <p className={label}>1 · Pemindahan Bahan Langsung</p>
          <p className="mt-2 font-serif text-3xl font-bold text-burgundy-900">939.489,194</p>
        </div>
        <div className={box}>
          <p className={label}>2 · Ruang Gang</p>
          <div className="mt-2">
            <Row label="Kantor" value="0,419" />
            <Row label="Pabrik" value="0,512" />
          </div>
        </div>
        <div className={box}>
          <p className={label}>3 · Ruangan Gudang</p>
          <div className="mt-2">
            <Row label="Storage I" value="0,914" />
            <Row label="Storage II" value="0,955" />
            <Row label="Warehouse" value="0,760" />
          </div>
        </div>
        <div className={box}>
          <p className={label}>4 · Pemanfaatan Volume Gudang</p>
          <div className="mt-2">
            <Row label="Storage I" value="0,034" />
            <Row label="Storage II" value="0,024" />
            <Row label="Warehouse" value="0,165" />
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-xl border border-gold-500/30 bg-burgundy-900 p-5 text-ivory sm:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
            5 · Perbandingan Pemanfaatan Ruang
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3">
            <span className="font-serif text-4xl font-bold text-gold-300">0,367</span>
            <span className="text-sm text-ivory/80">Efisien (di bawah 0,5): ruang optimal tanpa kondisi sempit</span>
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm leading-relaxed text-ink/75">
        Ruang gang pabrik (0,512) lebih besar dari kantor (0,419) untuk menampung lalu lintas material
        dan operator. Indeks ruangan gudang Storage I (0,914) dan Storage II (0,955) menunjukkan luas
        lantai terpakai optimal, sedangkan indeks volume gudang yang rendah menunjukkan masih ada
        peluang memanfaatkan ruang vertikal dengan rak bertingkat.
      </p>
    </Card>
  )
}

function Simulasi() {
  const [dist, setDist] = useState(15)
  const [freq, setFreq] = useState(10)
  const factor = (1 - dist / 100) * (1 - freq / 100)
  const newOmh = OMH_TOTAL * factor
  const pct = ((1 - factor) * 100).toFixed(2).replace('.', ',')

  const slider = (id, label, value, set, max) => (
    <div>
      <div className="mb-2 flex justify-between text-sm font-medium">
        <label htmlFor={id} className="text-ink/80">{label}</label>
        <span className="font-bold text-burgundy-800">{value}%</span>
      </div>
      <input
        id={id}
        type="range"
        min="0"
        max={max}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        className="w-full cursor-pointer accent-burgundy-700"
      />
    </div>
  )

  return (
    <Card className="p-6 sm:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <h3 className="font-serif text-2xl font-bold text-burgundy-900">Simulasi Penghematan OMH</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink/70">
              Geser slider untuk melihat potensi penghematan dari OMH {formatIDR(OMH_TOTAL)} lewat
              pengurangan jarak perpindahan dan frekuensi angkut.
            </p>
          </div>
          {slider('dist', 'Pengurangan jarak perpindahan', dist, setDist, 40)}
          {slider('freq', 'Pengurangan frekuensi angkut', freq, setFreq, 30)}
        </div>

        <div className="space-y-4 rounded-2xl border border-gold-500/30 bg-burgundy-900 p-6 text-ivory lg:col-span-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-gold-300">OMH saat ini</p>
            <p className="font-serif text-2xl font-bold">{formatIDR(OMH_TOTAL)}</p>
          </div>
          <div className="border-t border-ivory/15 pt-4">
            <p className="text-xs uppercase tracking-widest text-gold-300">Estimasi penghematan</p>
            <p className="font-serif text-3xl font-bold text-gold-300">{formatIDR(OMH_TOTAL - newOmh)}</p>
            <p className="text-xs text-ivory/70">Efisiensi gabungan {pct}%</p>
          </div>
          <div className="border-t border-ivory/15 pt-4">
            <p className="text-xs uppercase tracking-widest text-ivory/70">OMH setelah optimasi</p>
            <p className="font-serif text-2xl font-bold">{formatIDR(newOmh)}</p>
          </div>
        </div>
      </div>
    </Card>
  )
}

const panels = { metode: Metode, omh: Omh, evaluasi: Evaluasi, simulasi: Simulasi }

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
