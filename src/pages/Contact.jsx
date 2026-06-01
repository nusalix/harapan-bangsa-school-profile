import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Instagram, Globe, Send, CheckCircle2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import { Reveal } from '../components/ui'
import { school } from '../data/school'

const infos = [
  { icon: MapPin, title: 'Alamat', value: school.address },
  { icon: Phone, title: 'WhatsApp Admisi', value: school.whatsapp, href: school.whatsappLink },
  { icon: Mail, title: 'Email', value: school.email },
  { icon: Clock, title: 'Jam Operasional', value: 'Senin – Jumat, 07.30 – 16.00 WITA' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <>
      <PageHero
        crumb="Kontak"
        eyebrow="Hubungi Kami"
        title="Mari terhubung dengan HBICS"
        desc="Punya pertanyaan atau ingin menjadwalkan kunjungan ke sekolah? Tim kami dengan senang hati membantu."
      />

      <section className="py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          {/* Info + map */}
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {infos.map((info) => (
                <Reveal key={info.title}>
                  <div className="h-full rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                      <info.icon className="h-5 w-5" />
                    </span>
                    <h4 className="mt-3 font-bold text-ink">{info.title}</h4>
                    {info.href ? (
                      <a href={info.href} target="_blank" rel="noreferrer" className="mt-1 block text-sm leading-relaxed text-brand-700 hover:underline">
                        {info.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{info.value}</p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-4 flex gap-3">
                <a href={school.instagram} target="_blank" rel="noreferrer" className="btn-ghost flex-1">
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
                <a href={`https://${school.website}`} target="_blank" rel="noreferrer" className="btn-ghost flex-1">
                  <Globe className="h-4 w-4" /> Website
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-4 overflow-hidden rounded-3xl border border-slate-100 shadow-card">
                <iframe
                  title="Lokasi HBICS"
                  className="h-72 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(school.mapsQuery)}&output=embed`}
                />
              </div>
            </Reveal>
          </div>

          {/* Contact form */}
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card sm:p-8">
              <h3 className="text-xl font-bold text-ink">Kirim Pesan</h3>
              <p className="mt-1 text-sm text-ink-muted">Kami akan merespons secepatnya.</p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-6 text-center"
                >
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
                  <p className="mt-3 font-bold text-ink">Pesan terkirim!</p>
                  <p className="mt-1 text-sm text-ink-soft">Terima kasih, kami akan segera menghubungi Anda.</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }} className="btn-ghost mt-5">
                    Kirim pesan lain
                  </button>
                  <p className="mt-4 text-xs text-ink-muted">* Demo — pesan tidak dikirim ke server.</p>
                </motion.div>
              ) : (
                <form
                  onSubmit={(e) => { e.preventDefault(); setSent(true) }}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label className="text-sm font-semibold text-ink-soft">Nama Lengkap</label>
                    <input required value={form.name} onChange={set('name')} className="input mt-1.5" placeholder="Nama Anda" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-ink-soft">Email</label>
                    <input required type="email" value={form.email} onChange={set('email')} className="input mt-1.5" placeholder="email@contoh.com" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-ink-soft">Pesan</label>
                    <textarea required rows={5} value={form.message} onChange={set('message')} className="input mt-1.5" placeholder="Tuliskan pesan atau pertanyaan Anda..." />
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    Kirim Pesan <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
