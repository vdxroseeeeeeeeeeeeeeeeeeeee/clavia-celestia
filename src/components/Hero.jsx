import { company, images, stats } from '../data'
import { Container, Icon } from './ui'

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-burgundy-700/10 bg-[radial-gradient(circle_at_85%_15%,rgb(200_160_85/0.18),transparent_45%),radial-gradient(circle_at_10%_90%,rgb(90_24_43/0.10),transparent_50%),linear-gradient(180deg,#faf7f2,#f3ece4)]"
    >
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-burgundy-700/15 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-burgundy-800">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
            Konsultan tata letak fasilitas · Bandung, sejak 2012
          </p>
          <h1 className="mt-5 font-serif text-[2.6rem] font-bold leading-[1.05] text-burgundy-900 sm:text-6xl">
            Tata letak yang presisi, aliran material yang efisien.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
            {company.name} membantu industri manufaktur, dari skala kecil hingga besar, menata
            mesin, area kerja, dan gudang agar aliran material lebih pendek, biaya perpindahan
            lebih rendah, dan produksi lebih lancar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#kontak"
              className="inline-flex items-center gap-2 rounded-xl bg-burgundy-700 px-6 py-3.5 text-sm font-semibold text-ivory shadow-lg shadow-burgundy-900/20 transition-colors hover:bg-burgundy-900"
            >
              Konsultasi awal
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a
              href="#layanan"
              className="inline-flex items-center rounded-xl border border-burgundy-700/20 bg-white px-6 py-3.5 text-sm font-semibold text-burgundy-900 transition-colors hover:bg-burgundy-50"
            >
              Lihat layanan
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-burgundy-700/10 bg-white p-8 text-center shadow-soft">
            <img
              src={images.logo}
              alt="Logo PT Clavia Celestia Company"
              className="mx-auto h-44 w-auto object-contain sm:h-52"
            />
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-700">
              {company.tagline}
            </p>
          </div>
          <dl className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-burgundy-700/10 bg-white/80 px-2 py-3 text-center"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-2xl font-bold text-burgundy-900 sm:text-3xl">
                  {s.value}
                </dd>
                <p className="mt-0.5 text-[10px] leading-tight text-ink/60 sm:text-[11px]">
                  {s.label}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
