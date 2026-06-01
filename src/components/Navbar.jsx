import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ChevronRight } from 'lucide-react'
import Logo from './Logo'
import { school } from '../data/school'

const nav = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/akademik', label: 'Akademik' },
  { to: '/fasilitas', label: 'Fasilitas' },
  { to: '/ppdb', label: 'PPDB' },
  { to: '/berita', label: 'Berita' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-slate-100 bg-white/85 shadow-sm backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-[76px] items-center justify-between">
        <Link to="/" aria-label="Beranda HBICS">
          <Logo light={!scrolled} />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <li key={n.to}>
              <NavLink
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? scrolled
                        ? 'bg-brand-50 text-brand-700'
                        : 'bg-white/15 text-white'
                      : scrolled
                        ? 'text-ink-soft hover:text-brand-700'
                        : 'text-white/80 hover:text-white'
                  }`
                }
              >
                {n.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Link to="/ppdb" className="btn-primary">
            Daftar PPDB
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className={`grid h-11 w-11 place-items-center rounded-xl border transition-colors lg:hidden ${
            scrolled ? 'border-slate-200 bg-white text-ink' : 'border-white/20 bg-white/10 text-white'
          }`}
          aria-label="Buka menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold ${
                        isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-soft'
                      }`
                    }
                  >
                    {n.label}
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </NavLink>
                </li>
              ))}
              <li className="mt-2 px-1">
                <a href={school.whatsappLink} target="_blank" rel="noreferrer" className="btn-primary w-full">
                  Daftar PPDB Sekarang
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
