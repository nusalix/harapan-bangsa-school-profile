import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ChevronRight,
  Sparkles,
  Quote,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Star,
} from 'lucide-react'
import {
  school,
  stats,
  levels,
  programs,
  karya,
  testimonials,
  news,
  facilities,
  images,
} from '../data/school'
import { Reveal, Stagger, Item, Counter, SectionHeading } from '../components/ui'

/* ============ HERO — full-bleed photo with overlay + stat ribbon ============ */
function Hero() {
  return (
    <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden pt-[76px] text-white">
      <motion.img
        src={images.classroom1}
        alt="Suasana belajar di HBICS"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/80 to-ink/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />

      <div className="container-x relative z-10 py-20 lg:py-28">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5" />
            PPDB Tahun Ajaran Baru Telah Dibuka
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-4xl font-extrabold leading-[1.04] sm:text-5xl lg:text-6xl text-balance"
          >
            Sekolah Kristen yang Membentuk{' '}
            <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              Karakter & Karya
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200"
          >
            {school.fullName} di {school.city} — memadukan{' '}
            <span className="font-semibold text-white">Kurikulum Nasional & Cambridge</span> dengan
            pendidikan karakter Kristus, sejak {school.founded}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link to="/ppdb" className="btn-gold">
              Daftar PPDB Sekarang <ChevronRight className="h-4 w-4" />
            </Link>
            <Link to="/akademik" className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20">
              Lihat Program Akademik
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ============ STAT RIBBON — overlaps hero bottom ============ */
function StatRibbon() {
  return (
    <section className="relative z-20 -mt-16 lg:-mt-20">
      <div className="container-x">
        <Reveal>
          <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-glow lg:grid-cols-4 lg:divide-x lg:divide-slate-100">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-4 border-b border-slate-100 px-5 py-5 lg:border-b-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-2xl font-extrabold leading-none text-ink">
                    <Counter to={s.value} suffix={s.suffix} noPlus={s.noPlus} />
                  </div>
                  <p className="mt-1 text-xs font-medium text-ink-muted">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ============ MARQUEE strip ============ */
function Marquee() {
  const items = ['Cambridge IGCSE', 'Karakter Kristus', 'Kidspreneurship', 'Career Fair', 'Robotik & Coding', 'Sekolah K.A.R.Y.A', '15+ Ekstrakurikuler']
  const row = [...items, ...items]
  return (
    <section className="mt-16 overflow-hidden border-y border-slate-100 bg-slate-50 py-5 lg:mt-20">
      <motion.div
        className="flex w-max gap-10"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 26, ease: 'linear', repeat: Infinity }}
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-sm font-bold uppercase tracking-[0.18em] text-ink-soft">
            {t}
            <Sparkles className="h-4 w-4 text-gold-400" />
          </span>
        ))}
      </motion.div>
    </section>
  )
}

/* ============ INTRO — image-led with K.A.R.Y.A row ============ */
function Intro() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            center={false}
            eyebrow="Selamat Datang"
            title="Lebih dari nilai akademik — kami membentuk pribadi"
            desc={school.vision}
          />
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-3">
              {karya.map((k) => (
                <div key={k.word} className="group flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 font-display text-sm font-extrabold text-white">
                    {k.letter}
                  </span>
                  <span className="text-sm font-semibold text-ink">{k.word}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <Link to="/tentang" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-700 link-underline">
              Pelajari filosofi Sekolah K.A.R.Y.A <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative">
            <div className="absolute -right-4 -top-4 -z-10 hidden h-40 w-40 rounded-3xl bg-gold-400/80 sm:block" />
            <div className="absolute -bottom-4 -left-4 -z-10 hidden h-40 w-40 rounded-3xl bg-brand-500/30 sm:block" />
            <div className="overflow-hidden rounded-[2rem] shadow-soft">
              <img src={images.dpc1} alt="Kegiatan siswa HBICS" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-glow sm:-right-8"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Globe2 className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-extrabold leading-none text-ink">Cambridge</p>
                <p className="mt-1 text-xs text-ink-muted">Kurikulum Internasional</p>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ============ LEVELS — image-background bento cards ============ */
function Levels() {
  return (
    <section className="bg-ink py-20 text-white lg:py-28">
      <div className="container-x">
        <SectionHeading
          light
          eyebrow="Jenjang Pendidikan"
          title="Satu perjalanan belajar yang utuh"
          desc="Dari usia dini hingga siap kuliah — setiap jenjang menumbuhkan karakter dan kompetensi."
        />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {levels.map((lv, i) => (
            <Item key={lv.id} className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}>
              <Link to="/akademik" className="group relative block h-72 overflow-hidden rounded-3xl">
                <img src={lv.img} alt={lv.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur">
                  {lv.age}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">{lv.tag}</p>
                  <h3 className="mt-1 text-lg font-bold leading-tight">{lv.name}</h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-white/80 group-hover:gap-2">
                    Pelajari <ArrowRight className="h-4 w-4 transition-all" />
                  </span>
                </div>
              </Link>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ============ PROGRAMS — asymmetric bento ============ */
function Programs() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Keunggulan Kami"
          title="Program yang menyiapkan masa depan"
          desc="Pendekatan belajar yang menyenangkan, aplikatif, dan berstandar internasional."
        />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3 md:grid-rows-2">
          {/* Big image tile */}
          <Item className="md:col-span-1 md:row-span-2">
            <div className="group relative h-full min-h-[320px] overflow-hidden rounded-3xl">
              <img src={images.art2} alt="Kegiatan kreatif" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-900/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="text-xl font-bold">Belajar yang Menyenangkan</h3>
                <p className="mt-2 text-sm text-slate-200">Eksperimen, proyek, dan field trip yang menumbuhkan rasa ingin tahu.</p>
              </div>
            </div>
          </Item>
          {programs.map((p) => (
            <Item key={p.title}>
              <div className="group flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white transition-transform duration-300 group-hover:scale-110">
                  <p.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.desc}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ============ FACILITIES preview — photo grid ============ */
function FacilitiesPreview() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading center={false} eyebrow="Fasilitas" title="Ruang belajar yang lengkap" desc="Sarana modern yang mendukung tumbuh kembang akademik, seni, dan karakter." />
          <Reveal>
            <Link to="/fasilitas" className="btn-ghost shrink-0">Semua Fasilitas <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
        <Stagger className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {facilities.slice(0, 4).map((f) => (
            <Item key={f.name}>
              <Link to="/fasilitas" className="group relative block h-52 overflow-hidden rounded-3xl shadow-card">
                <img src={f.img} alt={f.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-white">
                  <span className="font-bold">{f.name}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </Link>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ============ TESTIMONIALS — featured + list (light) ============ */
function Testimonials() {
  const [main, ...rest] = testimonials
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <Reveal>
          <span className="eyebrow">Kata Mereka</span>
          <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl text-balance">
            Dipercaya keluarga di Balikpapan
          </h2>
          <div className="mt-8 rounded-3xl border border-slate-100 bg-gradient-to-br from-brand-600 to-brand-900 p-8 text-white shadow-soft">
            <Quote className="h-9 w-9 text-gold-400" />
            <p className="mt-4 text-lg leading-relaxed">“{main.quote}”</p>
            <div className="mt-6 flex items-center gap-3 border-t border-white/15 pt-5">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-gold-400 to-amber-600 font-display text-lg font-bold text-ink">
                {main.name.charAt(0)}
              </span>
              <div>
                <p className="font-bold">{main.name}</p>
                <p className="text-sm text-brand-200">{main.role}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Stagger className="space-y-5">
          {rest.map((t) => (
            <Item key={t.name} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
              <div className="flex items-center gap-1 text-gold-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">“{t.quote}”</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-50 font-display font-bold text-brand-700">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.role}</p>
                </div>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ============ NEWS preview ============ */
function NewsPreview() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading center={false} eyebrow="Kabar Terbaru" title="Berita & kegiatan sekolah" desc="Ikuti aktivitas, prestasi, dan pengumuman terkini dari HBICS." />
          <Reveal>
            <Link to="/berita" className="btn-ghost shrink-0">Semua Berita <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {news.slice(0, 3).map((n) => (
            <Item key={n.id}>
              <Link to="/berita" className="group block overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card transition-shadow hover:shadow-soft">
                <div className="relative h-44 overflow-hidden">
                  <img src={n.img} alt={n.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">{n.category}</span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium text-ink-muted">{n.date}</p>
                  <h3 className="mt-2 text-base font-bold leading-snug text-ink group-hover:text-brand-700">{n.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">{n.excerpt}</p>
                </div>
              </Link>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ============ CTA — image background ============ */
export function CtaBand() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center shadow-glow sm:px-16 lg:py-20">
            <img src={images.sports1} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-700/95 via-brand-800/90 to-brand-950/95" />
            <div className="pointer-events-none absolute -left-10 -top-10 h-60 w-60 rounded-full bg-gold-500/30 blur-3xl" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl text-balance">
                Bergabunglah bersama keluarga besar HBICS
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-brand-100">
                Daftarkan putra-putri Anda sekarang dan nikmati beragam program serta diskon PPDB.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link to="/ppdb" className="btn-gold">Mulai Pendaftaran <ChevronRight className="h-4 w-4" /></Link>
                <a href={school.whatsappLink} target="_blank" rel="noreferrer" className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20">
                  Konsultasi via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <StatRibbon />
      <Marquee />
      <Intro />
      <Levels />
      <Programs />
      <FacilitiesPreview />
      <Testimonials />
      <NewsPreview />
      <CtaBand />
    </>
  )
}
