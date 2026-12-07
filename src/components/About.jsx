import { images, misi } from '../data'
import { Card, Heading, Section } from './ui'

export default function About() {
  return (
    <Section id="tentang">
      <Heading
        eyebrow="Tentang Kami"
        title="Lebih dari satu dekade menata fasilitas industri"
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <Card className="p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-bold text-burgundy-800">Profil Perusahaan</h3>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/80">
              <p>
                <strong>PT Clavia Celestia Company</strong> adalah konsultan perancangan tata letak
                fasilitas yang berdiri pada <strong>14 Maret 2012</strong> di Bandung, Jawa Barat.
              </p>
              <p>
                Layanan kami mencakup analisis aliran material, perhitungan kebutuhan luas area,
                penyusunan alternatif tata letak, rancangan 2D dan 3D, serta perhitungan ongkos
                material handling. Setiap pekerjaan dikerjakan dengan metode yang sistematis dan
                dapat dipertanggungjawabkan, oleh tim yang memahami kebutuhan operasional klien.
              </p>
            </div>
          </Card>

          <Card className="p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-bold text-burgundy-800">Filosofi Nama & Logo</h3>
            <div className="mt-4 grid items-center gap-6 sm:grid-cols-[160px_1fr]">
              <div className="flex items-center justify-center rounded-2xl bg-ivory p-4">
                <img src={images.logo} alt="Logo Clavia Celestia" className="h-32 w-auto object-contain" />
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-ink/80">
                <p>
                  Nama <strong>Clavia Celestia</strong> memadukan nama <strong>Clara</strong> (Wakil
                  Direktur) dan <strong>Liestia</strong> (Direktur). Kata <em>Celestia</em> juga
                  melambangkan cita-cita yang tinggi.
                </p>
                <ul className="space-y-1.5">
                  <li>
                    <strong>Dua huruf C bertaut</strong> membentuk bulan sabit: Clavia dan Celestia
                    berjalan beriringan sebagai satu kesatuan.
                  </li>
                  <li>
                    <strong>Bintang emas empat sudut</strong>: arah, bimbingan, dan keunggulan
                    layanan.
                  </li>
                  <li>
                    <strong>Burgundy</strong> untuk kebijaksanaan dan profesionalisme;{' '}
                    <strong>emas</strong> untuk kualitas.
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-gold-500/30 bg-burgundy-900 p-7 text-ivory shadow-soft sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">Visi</p>
            <p className="mt-3 font-serif text-2xl font-semibold leading-snug sm:text-[1.7rem]">
              “Menjadi konsultan tata letak fasilitas yang terpercaya dan unggul di tingkat
              nasional.”
            </p>
          </div>

          <Card className="p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-700">Misi</p>
            <ol className="mt-4 space-y-4">
              {misi.map((m, i) => (
                <li key={i} className="flex gap-4 text-sm leading-relaxed text-ink/80">
                  <span className="font-serif text-xl font-bold leading-none text-gold-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </Section>
  )
}
