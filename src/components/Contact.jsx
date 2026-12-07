import { useState } from 'react'
import { company } from '../data'
import { Heading, Icon, Section } from './ui'

const field =
  'w-full rounded-xl border border-burgundy-700/15 bg-ivory px-4 py-3 text-sm outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30'

const layanan = [
  'Analisis Aliran Material',
  'Perancangan Tata Letak',
  'Visualisasi 2D & 3D',
  'Perhitungan Ongkos Material Handling',
]

export default function Contact() {
  const [form, setForm] = useState({ nama: '', perusahaan: '', layanan: layanan[0], pesan: '' })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const message = `Halo PT Clavia Celestia Company,\n\nSaya ${form.nama} dari ${form.perusahaan}.\nLayanan: ${form.layanan}\n\n${form.pesan}`

  const sendWhatsApp = (e) => {
    e.preventDefault()
    window.open(`https://wa.me/${company.phoneRaw}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
  }
  const mailHref = `mailto:${company.email}?subject=${encodeURIComponent(
    `Konsultasi: ${form.layanan}`,
  )}&body=${encodeURIComponent(message)}`

  const contacts = [
    { icon: 'pin', label: 'Alamat', value: company.address, href: company.mapsUrl },
    { icon: 'mail', label: 'Email', value: company.email, href: `mailto:${company.email}` },
    { icon: 'phone', label: 'Telepon / WhatsApp', value: company.phone, href: `https://wa.me/${company.phoneRaw}` },
  ]

  return (
    <Section id="kontak">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Heading
            eyebrow="Kontak"
            title="Hubungi kami untuk konsultasi awal"
            desc="Ceritakan produk, kapasitas produksi, atau kendala tata letak Anda saat ini. Tim kami akan membalas secepatnya."
          />
          <ul className="mt-8 space-y-3">
            {contacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex gap-4 rounded-2xl border border-burgundy-700/10 bg-white p-4 transition-colors hover:border-gold-500"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-burgundy-700 text-gold-300">
                    <Icon name={c.icon} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-gold-700">
                      {c.label}
                    </span>
                    <span className="mt-0.5 block break-words text-sm text-ink/85">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <form
            onSubmit={sendWhatsApp}
            className="space-y-4 rounded-2xl border border-burgundy-700/10 bg-white p-6 shadow-soft sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold">Nama lengkap</span>
                <input required value={form.nama} onChange={set('nama')} placeholder="Nama Anda" className={field} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold">Perusahaan</span>
                <input required value={form.perusahaan} onChange={set('perusahaan')} placeholder="PT / CV" className={field} />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold">Layanan</span>
              <select value={form.layanan} onChange={set('layanan')} className={field}>
                {layanan.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold">Kebutuhan proyek</span>
              <textarea
                required
                rows={4}
                value={form.pesan}
                onChange={set('pesan')}
                placeholder="Jenis produk, kapasitas produksi, atau kendala tata letak saat ini"
                className={field}
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="rounded-xl bg-burgundy-700 px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-burgundy-900"
              >
                Kirim via WhatsApp
              </button>
              <a
                href={mailHref}
                className="rounded-xl border border-burgundy-700/20 px-6 py-3 text-center text-sm font-semibold text-burgundy-900 transition-colors hover:bg-burgundy-50"
              >
                Kirim via Email
              </a>
            </div>
          </form>

          <div className="overflow-hidden rounded-2xl border border-burgundy-700/10 bg-white shadow-soft">
            <iframe
              title="Lokasi PT Clavia Celestia Company"
              src={company.mapsEmbed}
              className="h-64 w-full sm:h-72"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </Section>
  )
}
