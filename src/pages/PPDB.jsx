import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2,
  FileText,
  Calculator,
  Users,
  Sparkles,
  Send,
  PartyPopper,
  ChevronRight,
  ChevronLeft,
  Wallet,
  Tag,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Reveal, Stagger, Item, SectionHeading } from '../components/ui'
import {
  school,
  ppdbPrograms,
  siblingDiscount,
  tuitionEstimate,
  ppdbSteps,
  requiredDocs,
} from '../data/school'

const idr = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)

/* ---------------- CALCULATOR ---------------- */
function CostCalculator() {
  const levelKeys = Object.keys(tuitionEstimate)
  const [level, setLevel] = useState('sd')
  const [program, setProgram] = useState('trust')
  const [sibling, setSibling] = useState(0) // index into siblingDiscount, -1 = none

  const result = useMemo(() => {
    const base = tuitionEstimate[level]
    const prog = ppdbPrograms.find((p) => p.id === program)
    const progDisc = prog?.discount || 0
    const sibDisc = sibling >= 0 ? siblingDiscount[sibling].percent : 0
    // Use the best (larger) discount, not stacked — typical school policy
    const bestDisc = Math.max(progDisc, sibDisc)
    const annualAfter = Math.round(base.annual * (1 - bestDisc / 100))
    const saved = base.annual - annualAfter
    return { base, progDisc, sibDisc, bestDisc, annualAfter, saved, prog }
  }, [level, program, sibling])

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
      {/* Controls */}
      <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
        <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
          <Calculator className="h-5 w-5 text-brand-600" /> Simulasi Biaya
        </h3>

        <div className="mt-6 space-y-6">
          <div>
            <label className="text-sm font-semibold text-ink-soft">Jenjang</label>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {levelKeys.map((k) => (
                <button
                  key={k}
                  onClick={() => setLevel(k)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                    level === k ? 'bg-brand-600 text-white shadow-glow' : 'border border-slate-200 text-ink-soft hover:border-brand-300'
                  }`}
                >
                  {k.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-ink-soft">Program Pendaftaran</label>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {ppdbPrograms.filter((p) => p.discount > 0).map((p) => (
                <button
                  key={p.id}
                  onClick={() => setProgram(p.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                    program === p.id ? 'bg-brand-600 text-white shadow-glow' : 'border border-slate-200 text-ink-soft hover:border-brand-300'
                  }`}
                >
                  {p.name}
                  <span className={`text-xs ${program === p.id ? 'text-gold-300' : 'text-brand-600'}`}>-{p.discount}%</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-ink-soft">Program Saudara (Sibling)</label>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <button
                onClick={() => setSibling(-1)}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                  sibling === -1 ? 'bg-brand-600 text-white shadow-glow' : 'border border-slate-200 text-ink-soft hover:border-brand-300'
                }`}
              >
                Tidak ada
              </button>
              {siblingDiscount.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setSibling(i)}
                  className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                    sibling === i ? 'bg-brand-600 text-white shadow-glow' : 'border border-slate-200 text-ink-soft hover:border-brand-300'
                  }`}
                >
                  {s.order.replace('Anak ', '')} <span className="opacity-70">-{s.percent}%</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-950 p-6 text-white shadow-glow sm:p-8">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative">
          <p className="text-sm font-medium text-brand-100">Estimasi untuk {result.base.name}</p>

          <div className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-brand-100">Biaya Pendaftaran</span>
              <span className="font-semibold">{idr(result.base.registration)}</span>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-brand-100">Biaya Tahunan (normal)</span>
              <span className="font-semibold line-through opacity-70">{idr(result.base.annual)}</span>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="inline-flex items-center gap-1.5 text-gold-300">
                <Tag className="h-4 w-4" /> Diskon diterapkan
              </span>
              <span className="font-semibold text-gold-300">-{result.bestDisc}%</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={result.annualAfter}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 rounded-2xl bg-white/10 p-5 backdrop-blur"
            >
              <p className="text-xs uppercase tracking-wider text-brand-100">Biaya Tahunan Setelah Diskon</p>
              <p className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">{idr(result.annualAfter)}</p>
              {result.saved > 0 && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-gold-300">
                  <Sparkles className="h-4 w-4" /> Hemat {idr(result.saved)}
                </p>
              )}
            </motion.div>
          </AnimatePresence>

          <p className="mt-4 text-[11px] leading-relaxed text-brand-200">
            * Angka di atas merupakan ilustrasi demo dan bukan biaya resmi. Diskon diterapkan dari nilai
            tertinggi (tidak diakumulasi). Hubungi admisi untuk rincian biaya terkini.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---------------- REGISTRATION FORM ---------------- */
const emptyForm = {
  childName: '',
  birthDate: '',
  level: 'SD',
  parentName: '',
  phone: '',
  email: '',
  notes: '',
}

function RegistrationForm() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(emptyForm)
  const [done, setDone] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const steps = [
    { title: 'Data Calon Siswa', fields: ['childName', 'birthDate', 'level'] },
    { title: 'Data Orang Tua / Wali', fields: ['parentName', 'phone', 'email'] },
    { title: 'Konfirmasi', fields: ['notes'] },
  ]

  const canNext = () => {
    if (step === 0) return form.childName && form.birthDate
    if (step === 1) return form.parentName && form.phone
    return true
  }

  const submit = () => {
    setDone(true)
  }

  const waLink = useMemo(() => {
    const text = `Halo HBICS, saya ingin mendaftar PPDB.%0A%0ANama Anak: ${form.childName}%0ATgl Lahir: ${form.birthDate}%0AJenjang: ${form.level}%0ANama Ortu: ${form.parentName}%0ANo. HP: ${form.phone}%0AEmail: ${form.email}%0ACatatan: ${form.notes}`
    return `https://wa.me/6281350114557?text=${text}`
  }, [form])

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-emerald-100 bg-emerald-50 p-8 text-center sm:p-12"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-white">
          <PartyPopper className="h-8 w-8" />
        </span>
        <h3 className="mt-5 text-2xl font-bold text-ink">Pendaftaran Terkirim!</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">
          Terima kasih, <strong>{form.parentName || 'Bapak/Ibu'}</strong>. Data calon siswa{' '}
          <strong>{form.childName}</strong> telah kami terima. Tim admisi akan segera menghubungi Anda.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={waLink} target="_blank" rel="noreferrer" className="btn-primary">
            <Send className="h-4 w-4" /> Kirim juga via WhatsApp
          </a>
          <button
            onClick={() => {
              setForm(emptyForm)
              setStep(0)
              setDone(false)
            }}
            className="btn-ghost"
          >
            Daftar lagi
          </button>
        </div>
        <p className="mt-5 text-xs text-ink-muted">
          * Ini purwarupa demo — data tidak dikirim ke server mana pun.
        </p>
      </motion.div>
    )
  }

  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
      {/* Progress */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={i} className="flex flex-1 items-center gap-2">
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors ${
                i <= step ? 'bg-brand-600 text-white' : 'bg-slate-100 text-ink-muted'
              }`}
            >
              {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
            </span>
            {i < steps.length - 1 && (
              <span className={`h-0.5 flex-1 rounded ${i < step ? 'bg-brand-600' : 'bg-slate-100'}`} />
            )}
          </div>
        ))}
      </div>

      <h3 className="mt-6 text-lg font-bold text-ink">{steps[step].title}</h3>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="mt-5 space-y-4"
        >
          {step === 0 && (
            <>
              <Field label="Nama Lengkap Calon Siswa" value={form.childName} onChange={set('childName')} placeholder="Nama anak" />
              <Field label="Tanggal Lahir" type="date" value={form.birthDate} onChange={set('birthDate')} />
              <div>
                <label className="text-sm font-semibold text-ink-soft">Jenjang yang Dituju</label>
                <select value={form.level} onChange={set('level')} className="input mt-1.5">
                  <option>Happy Holy Kids</option>
                  <option>SD</option>
                  <option>SMP</option>
                  <option>SMA</option>
                </select>
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <Field label="Nama Orang Tua / Wali" value={form.parentName} onChange={set('parentName')} placeholder="Nama lengkap" />
              <Field label="Nomor WhatsApp" type="tel" value={form.phone} onChange={set('phone')} placeholder="08xxxxxxxxxx" />
              <Field label="Email (opsional)" type="email" value={form.email} onChange={set('email')} placeholder="email@contoh.com" />
            </>
          )}
          {step === 2 && (
            <>
              <div>
                <label className="text-sm font-semibold text-ink-soft">Catatan / Pertanyaan (opsional)</label>
                <textarea value={form.notes} onChange={set('notes')} rows={3} className="input mt-1.5" placeholder="Tuliskan pertanyaan Anda..." />
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                <p className="font-semibold text-ink">Ringkasan</p>
                <ul className="mt-2 space-y-1 text-ink-soft">
                  <li>Calon Siswa: <strong>{form.childName || '-'}</strong></li>
                  <li>Jenjang: <strong>{form.level}</strong></li>
                  <li>Orang Tua: <strong>{form.parentName || '-'}</strong></li>
                  <li>Kontak: <strong>{form.phone || '-'}</strong></li>
                </ul>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-7 flex items-center justify-between gap-3">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="btn-ghost disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" /> Kembali
        </button>
        {step < steps.length - 1 ? (
          <button onClick={() => canNext() && setStep((s) => s + 1)} disabled={!canNext()} className="btn-primary disabled:opacity-50">
            Lanjut <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button onClick={submit} className="btn-gold">
            Kirim Pendaftaran <Send className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}

function Field({ label, type = 'text', value, onChange, placeholder }) {
  return (
    <div>
      <label className="text-sm font-semibold text-ink-soft">{label}</label>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} className="input mt-1.5" />
    </div>
  )
}

/* ---------------- PAGE ---------------- */
export default function PPDB() {
  return (
    <>
      <PageHero
        crumb="PPDB"
        eyebrow="Penerimaan Peserta Didik Baru"
        title="PPDB Tahun Ajaran Baru telah dibuka"
        desc="Wujudkan masa depan terbaik untuk putra-putri Anda. Pilih program, hitung estimasi biaya, dan daftar dalam hitungan menit."
      />

      {/* Steps */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Alur Pendaftaran" title="4 langkah mudah" desc="Proses yang sederhana dari konsultasi hingga daftar ulang." />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ppdbSteps.map((s) => (
              <Item key={s.step} className="relative rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
                <span className="font-display text-5xl font-extrabold text-brand-100">0{s.step}</span>
                <h3 className="mt-2 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.desc}</p>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Programs */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Program & Diskon" title="Banyak keuntungan menanti" desc="Pilih program yang paling sesuai dengan kebutuhan keluarga Anda." />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ppdbPrograms.map((p) => (
              <Item key={p.id} className="relative flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
                {p.badge && (
                  <span className="absolute right-4 top-4 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold text-ink">{p.badge}</span>
                )}
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  {p.discount > 0 ? <Tag className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{p.name}</h3>
                {p.discount > 0 ? (
                  <p className="mt-1 text-2xl font-extrabold text-brand-600">Diskon {p.discount}%</p>
                ) : (
                  <p className="mt-1 text-2xl font-extrabold text-gold-600">Beasiswa</p>
                )}
                <p className="mt-1 text-xs font-medium text-ink-muted">{p.period}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{p.desc}</p>
              </Item>
            ))}
          </Stagger>

          {/* Sibling */}
          <Reveal>
            <div className="mt-8 flex flex-col items-center gap-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-card sm:flex-row sm:p-8">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-gold-400 to-amber-600 text-ink">
                  <Users className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-ink">Program Sibling</h3>
                  <p className="text-sm text-ink-muted">Diskon spesial untuk keluarga dengan lebih dari satu anak.</p>
                </div>
              </div>
              <div className="flex flex-1 flex-wrap justify-center gap-3 sm:justify-end">
                {siblingDiscount.map((s) => (
                  <div key={s.order} className="rounded-2xl bg-slate-50 px-5 py-3 text-center">
                    <p className="text-2xl font-extrabold text-brand-600">{s.percent}%</p>
                    <p className="text-xs font-medium text-ink-muted">{s.order}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Kalkulator Biaya"
            title="Hitung estimasi biaya sekolah"
            desc="Geser pilihan jenjang dan program untuk melihat estimasi biaya beserta diskonnya secara langsung."
          />
          <div className="mt-12">
            <CostCalculator />
          </div>
        </div>
      </section>

      {/* Form + Docs */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading center={false} eyebrow="Formulir Online" title="Daftar sekarang" desc="Isi formulir singkat di bawah ini — hanya butuh beberapa menit." />
            <div className="mt-8">
              <RegistrationForm />
            </div>
          </div>

          <div>
            <SectionHeading center={false} eyebrow="Persyaratan" title="Dokumen yang disiapkan" />
            <Stagger className="mt-8 space-y-3">
              {requiredDocs.map((d) => (
                <Item key={d} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                    <FileText className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-ink-soft">{d}</span>
                </Item>
              ))}
            </Stagger>
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 p-6 text-white shadow-soft">
              <Wallet className="h-8 w-8 text-gold-300" />
              <p className="mt-3 font-bold">Butuh bantuan?</p>
              <p className="mt-1 text-sm text-brand-100">Tim admisi kami siap membantu setiap langkah pendaftaran Anda.</p>
              <a href={school.whatsappLink} target="_blank" rel="noreferrer" className="btn-gold mt-4 w-full">
                Chat Admisi WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
