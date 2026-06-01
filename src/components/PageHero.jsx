import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

export default function PageHero({ eyebrow, title, desc, crumb }) {
  return (
    <section className="relative overflow-hidden bg-ink pt-[76px] text-white">
      <div className="absolute inset-0 bg-hero-mesh opacity-90" />
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="container-x relative py-20 lg:py-28">
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 flex items-center gap-1.5 text-sm text-brand-200"
        >
          <Link to="/" className="hover:text-white">Beranda</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white">{crumb}</span>
        </motion.nav>
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300"
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl text-balance"
        >
          {title}
        </motion.h1>
        {desc && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-100"
          >
            {desc}
          </motion.p>
        )}
      </div>
      <div className="relative h-12 bg-white" style={{ borderTopLeftRadius: '2rem', borderTopRightRadius: '2rem' }} />
    </section>
  )
}
