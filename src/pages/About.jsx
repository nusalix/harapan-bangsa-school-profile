import { motion } from 'framer-motion'
import { Target, Eye, Heart, Building2, CheckCircle2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import { Reveal, Stagger, Item, SectionHeading } from '../components/ui'
import { CtaBand } from './Home'
import { school, missions, karya, stats, images } from '../data/school'
import { Counter } from '../components/ui'

const timeline = [
  { year: '2008', title: 'Awal Mula', text: 'Sekolah Kristen Harapan Bangsa berdiri sebagai kelanjutan dari TK Happy Holy Kids.' },
  { year: '2015', title: 'Bertumbuh', text: 'Memperluas jenjang hingga SMP & SMA dengan fasilitas yang semakin lengkap.' },
  { year: '2020', title: 'Sekolah K.A.R.Y.A', text: 'Meluncurkan kerangka pendidikan K.A.R.Y.A sebagai arah pendidikan seluruh jenjang.' },
  { year: '2026', title: 'Standar Global', text: 'Kurikulum Cambridge & sertifikasi IGCSE mengantar lulusan ke universitas dunia.' },
]

const founders = ['Ronny Runtukahu', 'Doni Prasetyo', 'Daniel Henson', 'Lenny Priskila Tan (Alm.)']

export default function About() {
  return (
    <>
      <PageHero
        crumb="Tentang"
        eyebrow="Tentang Kami"
        title="Tumbuh dalam karakter, unggul dalam karya"
        desc={`${school.fullName} berdiri sejak ${school.founded} di bawah ${school.foundation}, berkomitmen mendidik generasi berkarakter Kristus.`}
      />

      {/* Story */}
      <section className="py-20 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Kisah Kami</span>
            <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl text-balance">
              Berakar dari kasih, bertumbuh menjadi sekolah terpadu
            </h2>
            <div className="mt-5 space-y-4 text-ink-soft leading-relaxed">
              <p>
                Berawal dari TK <strong>Happy Holy Kids</strong>, pada tahun {school.founded} berdirilah{' '}
                {school.name} untuk melanjutkan pendidikan anak-anak ke jenjang yang lebih tinggi.
              </p>
              <p>
                Kedua institusi bernaung di bawah <strong>{school.foundation}</strong>, didirikan oleh empat
                tokoh dengan visi yang sama: menghadirkan pendidikan berkualitas yang berlandaskan kebenaran
                Firman Tuhan.
              </p>
            </div>
            <div className="mt-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Para Pendiri</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {founders.map((f) => (
                  <span key={f} className="rounded-full bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-800">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mb-4 overflow-hidden rounded-3xl shadow-soft">
              <img src={images.classroom1} alt="Suasana sekolah HBICS" loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-3xl border border-slate-100 bg-white p-6 text-center shadow-card">
                  <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <div className="text-3xl font-extrabold text-ink">
                    <Counter to={s.value} suffix={s.suffix} noPlus={s.noPlus} />
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 p-8 text-white shadow-soft">
                <div className="absolute inset-0 bg-grid opacity-20" />
                <div className="relative">
                  <Eye className="h-10 w-10 text-gold-300" />
                  <h3 className="mt-4 text-2xl font-bold">Visi</h3>
                  <p className="mt-3 leading-relaxed text-brand-50">{school.vision}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-slate-100 bg-white p-8 shadow-card">
                <Target className="h-10 w-10 text-brand-600" />
                <h3 className="mt-4 text-2xl font-bold text-ink">Misi</h3>
                <p className="mt-3 text-ink-muted">Diwujudkan melalui enam pilar utama kami.</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {missions.map((m) => (
                    <li key={m.title} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      <span className="text-ink-soft">{m.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Mission detail cards */}
          <Stagger className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {missions.map((m) => (
              <Item key={m.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <m.icon className="h-5 w-5" />
                </span>
                <h4 className="mt-4 font-bold text-ink">{m.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{m.text}</p>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* K.A.R.Y.A framework */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Kerangka Pendidikan"
            title="Filosofi Sekolah K.A.R.Y.A"
            desc="Lima nilai yang menjadi arah pendidikan kami sejak Maret 2020, dari TK hingga SMA."
          />
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {karya.map((k, i) => (
              <Item key={i} className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 font-display text-3xl font-extrabold text-white">
                  {k.letter}
                </span>
                <h4 className="mt-4 text-lg font-bold text-ink">{k.word}</h4>
                <p className="mt-2 text-sm leading-snug text-ink-muted">{k.desc}</p>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-ink py-20 text-white lg:py-24">
        <div className="container-x">
          <SectionHeading light eyebrow="Perjalanan Kami" title="Jejak langkah HBICS" />
          <div className="relative mt-16">
            <div className="absolute left-4 top-0 h-full w-px bg-white/15 md:left-1/2" />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <motion.div
                  key={t.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex md:items-center ${i % 2 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="hidden flex-1 md:block" />
                  <span className="absolute left-4 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-gold-400 text-xs font-bold text-ink md:left-1/2">
                    {i + 1}
                  </span>
                  <div className={`ml-12 flex-1 md:ml-0 ${i % 2 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                      <span className="text-sm font-bold text-gold-300">{t.year}</span>
                      <h4 className="mt-1 text-lg font-bold text-white">{t.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-brand-100">{t.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="pt-20" />
      <CtaBand />
    </>
  )
}
