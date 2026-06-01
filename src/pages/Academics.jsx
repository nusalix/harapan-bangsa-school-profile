import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Clock, Globe2, BookMarked, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { Reveal, Stagger, Item, SectionHeading } from '../components/ui'
import { CtaBand } from './Home'
import { levels } from '../data/school'

const subjects = [
  'Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'Sains',
  'Seni Budaya', 'Musik', 'ICT', 'Mandarin', 'Pendidikan Jasmani',
  'Studi Lingkungan', 'Pendidikan Agama',
]

const extras = [
  'Robotik', 'Coding', 'Tari', 'Memasak', 'Paduan Suara', 'Basket',
  'Futsal', 'English Club', 'Sains Club', 'Seni Lukis', 'Musik', 'Pramuka',
]

export default function Academics() {
  const [active, setActive] = useState(levels[1].id)
  const current = levels.find((l) => l.id === active)

  return (
    <>
      <PageHero
        crumb="Akademik"
        eyebrow="Program Akademik"
        title="Kurikulum Nasional, terpadu Cambridge"
        desc="Memadukan standar nasional dengan kurikulum internasional Cambridge — menyiapkan siswa berpikir kritis dan berkompetisi global."
      />

      {/* Level switcher */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Jenjang Pendidikan"
            title="Pilih jenjang untuk melihat detail"
          />

          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
            {levels.map((lv) => (
              <button
                key={lv.id}
                onClick={() => setActive(lv.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  active === lv.id
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'border border-slate-200 bg-white text-ink-soft hover:border-brand-300'
                }`}
              >
                <lv.icon className="h-4 w-4" />
                {lv.name.split(' (')[0]}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-2"
            >
              <div className="relative overflow-hidden rounded-3xl p-8 text-white shadow-soft">
                <img src={current.img} alt={current.name} className="absolute inset-0 h-full w-full object-cover" />
                <div className={`absolute inset-0 bg-gradient-to-br ${current.color} opacity-90`} />
                <div className="relative">
                  <current.icon className="h-14 w-14 text-white/90" />
                  <span className="mt-4 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                    {current.age}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold">{current.name}</h3>
                  <p className="mt-2 text-sm font-medium text-white/80">{current.tag}</p>
                  <p className="mt-4 leading-relaxed text-white/90">{current.blurb}</p>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-card">
                <h4 className="flex items-center gap-2 text-lg font-bold text-ink">
                  <BookMarked className="h-5 w-5 text-brand-600" /> Keunggulan Program
                </h4>
                <ul className="mt-4 space-y-3">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                      <span className="text-ink-soft">{h}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/ppdb" className="btn-primary mt-8 w-full">
                  Daftar ke jenjang ini <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Curriculum highlight */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Kurikulum</span>
            <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl text-balance">
              Berstandar Cambridge University, Inggris
            </h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              Kurikulum internasional Cambridge kami diadaptasi agar siswa tidak hanya mengerti pelajaran,
              tetapi juga bertumbuh dan berpikir kritis sejak dini. Pembelajaran berlangsung menyenangkan —
              melalui eksperimen, proyek, dan field trip.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Globe2, label: 'Cambridge IGCSE', sub: 'Sertifikasi internasional' },
                { icon: Clock, label: 'Full Day', sub: '08.00 – 14.25 WITA' },
                { icon: BookMarked, label: '11+ Mapel', sub: 'Termasuk Mandarin & ICT' },
              ].map((c) => (
                <div key={c.label} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
                  <c.icon className="h-6 w-6 text-brand-600" />
                  <p className="mt-2 text-sm font-bold text-ink">{c.label}</p>
                  <p className="text-xs text-ink-muted">{c.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-card">
              <h4 className="font-bold text-ink">Mata Pelajaran</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {subjects.map((s) => (
                  <span key={s} className="rounded-full bg-brand-50 px-3.5 py-1.5 text-sm font-medium text-brand-800">
                    {s}
                  </span>
                ))}
              </div>
              <h4 className="mt-8 font-bold text-ink">15+ Ekstrakurikuler</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {extras.map((s) => (
                  <span key={s} className="rounded-full border border-slate-200 px-3.5 py-1.5 text-sm font-medium text-ink-soft">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Signature programs */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Program Khas"
            title="Belajar yang aplikatif & bermakna"
            desc="Inisiatif unik yang membentuk karakter, kemandirian, dan jiwa wirausaha siswa."
          />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                title: 'Career Fair',
                desc: 'Mengenalkan beragam profesi kepada siswa agar mereka dapat menemukan passion dan cita-cita sejak dini.',
                color: 'from-brand-500 to-brand-700',
              },
              {
                title: 'Kidspreneurship',
                desc: 'Pelatihan kewirausahaan yang melatih kemandirian, kreativitas, dan kepercayaan diri siswa melalui praktik nyata.',
                color: 'from-gold-500 to-amber-600',
              },
            ].map((p) => (
              <Item key={p.title}>
                <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${p.color} p-8 text-white shadow-soft`}>
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <div className="relative">
                    <h3 className="text-2xl font-bold">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-white/90">{p.desc}</p>
                  </div>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
