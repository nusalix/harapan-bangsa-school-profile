export default function Logo({ className = '', light = false }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-900 shadow-glow">
        <svg viewBox="0 0 64 64" className="h-7 w-7">
          <path d="M32 12 L52 22 L32 32 L12 22 Z" fill="#dbae4f" />
          <path
            d="M20 28 L20 40 C20 46 26 50 32 50 C38 50 44 46 44 40 L44 28 L32 34 Z"
            fill="#fff"
            opacity="0.95"
          />
        </svg>
      </span>
      <div className="leading-none">
        <span className={`block text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
          HBICS
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${light ? 'text-brand-200' : 'text-brand-600'}`}>
          Harapan Bangsa
        </span>
      </div>
    </div>
  )
}
