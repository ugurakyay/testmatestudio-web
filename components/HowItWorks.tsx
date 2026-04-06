const steps = [
  {
    num: '01',
    title: 'Fuzzy metin eşleştirme',
    desc: 'Kırılan selector\'ın metni sayfadaki tüm görünür text node\'larla Levenshtein mesafesiyle karşılaştırılır. Benzerlik 0.80 üzerindeyse otomatik uygulanır.',
    color: 'text-brand-400',
    bg: 'bg-brand-900/40 border-brand-800/50',
  },
  {
    num: '02',
    title: 'DOM accessibility tree diff',
    desc: 'Sayfanın erişilebilirlik ağacı yakalanır. Her node, kırılan locator\'ın niyetiyle (rol, isim, ARIA, pozisyon) skorlanır. 0.85 üzeri otomatik uygulanır.',
    color: 'text-blue-400',
    bg: 'bg-blue-900/20 border-blue-800/30',
  },
  {
    num: '03',
    title: 'AI fallback (Claude API)',
    desc: 'Kırılan selector, DOM snapshot ve test bağlamı Claude\'a gönderilir. Önerilen selector canlı DOM\'da doğrulandıktan sonra insan onayına sunulur.',
    color: 'text-purple-400',
    bg: 'bg-purple-900/20 border-purple-800/30',
  },
  {
    num: '04',
    title: 'Manuel log',
    desc: 'Hiçbir strateji işe yaramazsa healing-report.json\'a strateji: "manual" olarak yazılır. Dashboard\'da kırmızı işaretlenerek ekibi uyarır.',
    color: 'text-amber-400',
    bg: 'bg-amber-900/20 border-amber-800/30',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-brand-400 text-sm font-semibold tracking-widest uppercase mb-3">Nasıl çalışır</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">4 katmanlı onarım pipeline&apos;ı</h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            İlk güvenilir çözümde durur. Gereksiz API çağrısı yapmaz, gereksiz maliyet oluşturmaz.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 gap-5">
          {steps.map((step) => (
            <div
              key={step.num}
              className={`rounded-2xl border p-7 ${step.bg} transition-all hover:scale-[1.01]`}
            >
              <div className={`text-xs font-mono font-semibold tracking-widest mb-3 ${step.color}`}>
                {step.num}
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Auto-apply rules */}
        <div className="mt-10 rounded-2xl border border-white/8 bg-white/[0.02] p-7">
          <h3 className="font-semibold mb-4 text-white/80">Otomatik uygulama hiçbir zaman yapılmaz:</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[
              'Güven skoru < 0.65',
              'İki aday arasında fark < 0.05',
              'payment, checkout, auth, login, stripe içeren dosyalar',
              'LLM önerisi canlı DOM\'da bulunamadı',
              'Aynı selector 3+ kez başarısız',
              'LLM katmanı sonuçları (her zaman insan onayı)',
            ].map((rule) => (
              <div key={rule} className="flex items-start gap-2 text-sm text-white/50">
                <span className="text-red-400 mt-0.5">✗</span>
                {rule}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
