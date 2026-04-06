import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden pt-16">
      {/* Glow effect */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-brand-400/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center py-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-brand-600/40 bg-brand-900/40 text-brand-200 text-xs px-4 py-1.5 rounded-full mb-8 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
          Playwright için AI destekli self-healing sistemi
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-up">
          Kırılan testler<br />
          <span className="text-brand-400">artık geçmiş</span>
        </h1>

        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up animate-delay-100">
          UI değiştiğinde Playwright locator'larınız kırılmaz. AI_Test_Stabiliser
          broken selector'ları gerçek zamanlı tespit eder, onarır ve raporlar.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-up animate-delay-200">
          <Link
            href="/signup"
            className="bg-brand-400 hover:bg-brand-600 text-white px-8 py-3.5 rounded-xl font-semibold text-base transition-all hover:scale-105 active:scale-95"
          >
            Ücretsiz başla →
          </Link>
          <Link
            href="#how"
            className="border border-white/10 hover:border-white/20 text-white/70 hover:text-white px-8 py-3.5 rounded-xl font-medium text-base transition-all"
          >
            Nasıl çalışır?
          </Link>
        </div>

        {/* Code snippet */}
        <div className="inline-block text-left animate-fade-up animate-delay-300">
          <div className="bg-white/[0.04] border border-white/8 rounded-2xl overflow-hidden">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
              <div className="w-3 h-3 rounded-full bg-white/10"/>
              <div className="w-3 h-3 rounded-full bg-white/10"/>
              <div className="w-3 h-3 rounded-full bg-white/10"/>
              <span className="ml-2 text-white/30 text-xs font-mono">login.spec.ts</span>
            </div>
            {/* Code */}
            <div className="px-6 py-5 font-mono text-sm leading-7">
              <div>
                <span className="code-gray">// Öncesi</span>
              </div>
              <div>
                <span className="code-gray">import</span>
                <span className="code-white"> {'{ test, expect }'} </span>
                <span className="code-gray">from</span>
                <span className="text-amber-400"> &apos;@playwright/test&apos;</span>
              </div>
              <div className="mt-3">
                <span className="code-gray">// Sonrası — tek satır değişiklik</span>
              </div>
              <div>
                <span className="code-gray">import</span>
                <span className="code-white"> {'{ test, expect }'} </span>
                <span className="code-gray">from</span>
                <span className="code-green"> &apos;./src/runtime/fixture&apos;</span>
              </div>
              <div className="mt-3 text-brand-400/80 text-xs">
                ✓ Self-healing aktif — locator&apos;lar artık otomatik onarılır
              </div>
            </div>
          </div>
        </div>

        {/* Social proof */}
        <p className="mt-8 text-white/30 text-sm animate-fade-up animate-delay-400">
          Kurulum 2 dakika · Kredi kartı gerekmez · Ücretsiz plan sonsuza dek ücretsiz
        </p>
      </div>
    </section>
  )
}
