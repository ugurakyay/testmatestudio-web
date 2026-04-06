import Link from 'next/link'

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 grid-bg">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-7 h-7 rounded-md bg-brand-400 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7 L5 10 L12 3" stroke="#0A0F0D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-semibold text-[15px]">testmate<span className="text-brand-400">studio</span></span>
          </Link>
          <h1 className="text-2xl font-bold mb-2">Ücretsiz başla</h1>
          <p className="text-white/40 text-sm">Kredi kartı gerekmez</p>
        </div>

        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-7 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-white/60 mb-1.5">Ad</label>
              <input
                type="text"
                placeholder="Ugur"
                className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-400/60 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-white/60 mb-1.5">Soyad</label>
              <input
                type="text"
                placeholder="Akyay"
                className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-400/60 transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-1.5">Email</label>
            <input
              type="email"
              placeholder="siz@sirket.com"
              className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-400/60 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-1.5">Şifre</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-400/60 transition-colors"
            />
          </div>
          <button className="w-full bg-brand-400 hover:bg-brand-600 text-white py-3 rounded-xl font-semibold text-sm transition-colors">
            Hesap oluştur
          </button>
          <p className="text-center text-sm text-white/30">
            Zaten hesabınız var mı?{' '}
            <Link href="/login" className="text-brand-400 hover:text-brand-200 transition-colors">
              Giriş yapın
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
