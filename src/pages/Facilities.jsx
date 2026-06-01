import { ShieldCheck, Wifi, Bus, HeartPulse } from 'lucide-react'
import PageHero from '../components/PageHero'
import { Stagger, Item, SectionHeading, TiltCard } from '../components/ui'
import { CtaBand } from './Home'
import { facilities, galleryTiles } from '../data/school'

const support = [
  { icon: ShieldCheck, title: 'Keamanan Penuh', text: 'Sistem keamanan dan lingkungan yang aman serta nyaman.' },
  { icon: Wifi, title: 'Lingkungan Digital', text: 'Akses internet & perangkat untuk literasi digital.' },
  { icon: HeartPulse, title: 'Ruang Kesehatan', text: 'Penanganan kesehatan dasar untuk seluruh siswa.' },
  { icon: Bus, title: 'Akses Strategis', text: 'Lokasi mudah dijangkau di Balikpapan Utara.' },
]

export default function Facilities() {
  return (
    <>
      <PageHero
        crumb="Fasilitas"
        eyebrow="Fasilitas"
        title="Ruang belajar yang aman, lengkap & inspiratif"
        desc="Infrastruktur yang dirancang untuk mendukung tumbuh kembang akademik, seni, dan karakter setiap siswa."
      />

      {/* Facility grid */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Sarana & Prasarana"
            title="Fasilitas unggulan kami"
            desc="Setiap ruang dirancang untuk pengalaman belajar yang maksimal."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((f) => (
              <Item key={f.name}>
                <TiltCard className="h-full">
                  <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card transition-shadow hover:shadow-soft">
                    <div className="relative h-40 overflow-hidden">
                      <img src={f.img} alt={f.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-brand-600 backdrop-blur">
                        <f.icon className="h-5 w-5" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-bold text-ink">{f.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.desc}</p>
                    </div>
                  </div>
                </TiltCard>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Gallery mosaic */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Galeri"
            title="Sekilas suasana HBICS"
            desc="Potret kegiatan dan ruang belajar di lingkungan sekolah kami."
          />
          <Stagger className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4">
            {galleryTiles.map((t, i) => (
              <Item key={i} className={t.span}>
                <div className="group relative h-full overflow-hidden rounded-3xl shadow-card">
                  <img src={t.img} alt={t.label} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5">
                    <p className="text-lg font-bold text-white drop-shadow">{t.label}</p>
                  </div>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Support features */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-soft sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
            {support.map((s) => (
              <div key={s.title} className="flex gap-4 rounded-2xl p-4 transition-colors hover:bg-slate-50">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <s.icon className="h-6 w-6" />
                </span>
                <div>
                  <h4 className="font-bold text-ink">{s.title}</h4>
                  <p className="mt-1 text-sm leading-snug text-ink-muted">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
