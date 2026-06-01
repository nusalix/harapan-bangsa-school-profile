import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Instagram, Globe, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { school } from '../data/school'

const cols = [
  {
    title: 'Jelajahi',
    links: [
      { to: '/tentang', label: 'Tentang Kami' },
      { to: '/akademik', label: 'Program Akademik' },
      { to: '/fasilitas', label: 'Fasilitas' },
      { to: '/berita', label: 'Berita & Galeri' },
    ],
  },
  {
    title: 'Penerimaan',
    links: [
      { to: '/ppdb', label: 'Alur PPDB' },
      { to: '/ppdb', label: 'Program & Diskon' },
      { to: '/ppdb', label: 'Kalkulator Biaya' },
      { to: '/kontak', label: 'Campus Tour' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-slate-300">
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container-x relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              {school.fullName}. Mendidik generasi berkarakter Kristus yang menghasilkan karya unggul bagi
              Indonesia sejak {school.founded}.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={school.instagram}
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-brand-600"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`https://${school.website}`}
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-brand-600"
                aria-label="Website"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">{col.title}</h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l, i) => (
                  <li key={i}>
                    <Link
                      to={l.to}
                      className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {l.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Hubungi Kami</h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span className="text-slate-400">{school.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={school.whatsappLink} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white">
                  {school.whatsapp} (WhatsApp)
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <span className="text-slate-400">{school.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>© {school.founded}–2026 {school.name}. Seluruh hak cipta dilindungi.</p>
          <p className="text-slate-600">
            Demo desain ulang • dibuat sebagai purwarupa UI/UX (tanpa backend).
          </p>
        </div>
      </div>
    </footer>
  )
}
