import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CalendarDays } from 'lucide-react'
import PageHero from '../components/PageHero'
import { Item, Stagger, SectionHeading } from '../components/ui'
import { CtaBand } from './Home'
import { news, galleryTiles } from '../data/school'

const categories = ['Semua', 'Prestasi', 'Event', 'Pengumuman', 'Kegiatan']

export default function News() {
  const [filter, setFilter] = useState('Semua')
  const filtered = filter === 'Semua' ? news : news.filter((n) => n.category === filter)
  const featured = news[0]

  return (
    <>
      <PageHero
        crumb="Berita"
        eyebrow="Berita & Galeri"
        title="Aktivitas, prestasi & kabar terbaru"
        desc="Ikuti perkembangan kegiatan dan pencapaian keluarga besar HBICS."
      />

      {/* Featured */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft lg:grid-cols-2">
            <div className="relative min-h-[260px] overflow-hidden">
              <img src={featured.img} alt={featured.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              <span className="absolute left-6 top-6 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
                {featured.category}
              </span>
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-10">
              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted">
                <CalendarDays className="h-4 w-4" /> {featured.date}
              </p>
              <h2 className="mt-3 text-2xl font-extrabold leading-snug text-ink sm:text-3xl">{featured.title}</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">{featured.excerpt}</p>
              <button className="mt-6 inline-flex w-fit items-center gap-2 font-semibold text-brand-700 link-underline">
                Baca selengkapnya <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter + grid */}
      <section className="pb-20 lg:pb-24">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  filter === c ? 'bg-brand-600 text-white shadow-glow' : 'border border-slate-200 text-ink-soft hover:border-brand-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((n) => (
                <motion.article
                  key={n.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card transition-shadow hover:shadow-soft"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img src={n.img} alt={n.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">
                      {n.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-ink-muted">{n.date}</p>
                    <h3 className="mt-2 text-base font-bold leading-snug text-ink group-hover:text-brand-700">{n.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{n.excerpt}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Galeri Foto" title="Momen di HBICS" desc="Kilasan suasana belajar dan kegiatan sekolah." />
          <Stagger className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4">
            {galleryTiles.map((t, i) => (
              <Item key={i} className={t.span}>
                <div className="group relative h-full overflow-hidden rounded-3xl shadow-card">
                  <img src={t.img} alt={t.label} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-5 text-lg font-bold text-white drop-shadow">{t.label}</p>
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
