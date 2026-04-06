import Link from 'next/link'

export default function Footer() {
  return (
    <>
      {/* CTA Section */}
      <section className="py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="rounded-3xl border border-brand-800/50 bg-brand-900/30 p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Testlerinizi kararlı hale getirin
            </h2>
            <p className="text-white/50 text-lg mb-8 max-w-lg mx-auto">
              2 dakikada kurulum. İlk healing olayını görmek için sadece bir test çalıştırmanız yeterli.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-brand-400 hover:bg-brand-600 text-white px-8 py-3.5 rounded-xl font-semibold transition-all hover:scale-105"
              >
                Ücretsiz başla →
              </Link>
              <a
                href="https://github.com/ugurakyay/AI_Test_Stabiliser"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/10 hover:border-white/20 text-white/60 hover:text-white px-8 py-3.5 rounded-xl font-medium transition-all flex items-center gap-2 justify-center"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
                </svg>
                GitHub&apos;da incele
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-md bg-brand-400 flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7 L5 10 L12 3" stroke="#0A0F0D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="font-semibold text-sm">testmate<span className="text-brand-400">studio</span></span>
              </div>
              <p className="text-white/40 text-sm max-w-xs leading-relaxed">
                AI destekli Playwright self-healing sistemi. Kırılan testleri otomatik onarır.
              </p>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">Ürün</p>
                <ul className="space-y-2">
                  {['Özellikler', 'Fiyatlar', 'Changelog', 'Roadmap'].map(l => (
                    <li key={l}><a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">Kaynaklar</p>
                <ul className="space-y-2">
                  {['Dökümanlar', 'GitHub', 'Blog', 'Destek'].map(l => (
                    <li key={l}><a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">Şirket</p>
                <ul className="space-y-2">
                  {['Hakkımızda', 'İletişim', 'Gizlilik', 'Kullanım şartları'].map(l => (
                    <li key={l}><a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-white/30 text-xs">© 2026 testmatestudio.online — Tüm hakları saklıdır.</p>
            <p className="text-white/30 text-xs">Powered by Claude API · Playwright</p>
          </div>
        </div>
      </footer>
    </>
  )
}
