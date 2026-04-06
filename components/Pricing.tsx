const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/ay',
    desc: 'Denemek için',
    featured: false,
    cta: 'Ücretsiz başla',
    href: '/signup',
    features: [
      'Ayda 500 healing eventi',
      '1 proje',
      'Fuzzy + DOM katmanı',
      'Temel dashboard',
      'healing-report.json',
      'Community destek',
    ],
  },
  {
    name: 'Pro',
    price: '$99',
    period: '/ay',
    desc: 'Büyüyen QA ekipleri için',
    featured: true,
    cta: 'Pro\'yu dene',
    href: '/signup?plan=pro',
    features: [
      'Ayda 25.000 healing eventi',
      '10 proje',
      'AI (Claude) katmanı',
      'Cloud dashboard',
      'CI/CD entegrasyonu',
      'Detaylı raporlar & istatistik',
      'Email destek',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Görüşme',
    period: '',
    desc: 'Kurumsal ihtiyaçlar için',
    featured: false,
    cta: 'İletişime geç',
    href: '/contact',
    features: [
      'Sınırsız healing eventi',
      'Sınırsız proje',
      'SSO / SAML',
      'SLA garantisi',
      'Özel kurulum',
      'Öncelikli destek',
      'Özel raporlama',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-brand-400 text-sm font-semibold tracking-widest uppercase mb-3">Fiyatlandırma</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Şeffaf fiyatlar</h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Kullandığınız kadar ödeyin. Kredi kartı gerektirmeden ücretsiz başlayın.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-7 border transition-all ${
                plan.featured
                  ? 'border-brand-400/60 bg-brand-900/20 scale-[1.02]'
                  : 'border-white/8 bg-white/[0.02]'
              }`}
            >
              {plan.featured && (
                <div className="inline-block bg-brand-400 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  En popüler
                </div>
              )}
              <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
              <p className="text-white/40 text-sm mb-4">{plan.desc}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-white/40 text-sm">{plan.period}</span>
              </div>
              <a
                href={plan.href}
                className={`block text-center py-3 rounded-xl font-medium text-sm transition-all mb-6 ${
                  plan.featured
                    ? 'bg-brand-400 hover:bg-brand-600 text-white'
                    : 'border border-white/10 hover:border-white/20 text-white/70 hover:text-white'
                }`}
              >
                {plan.cta}
              </a>
              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/60">
                    <span className="text-brand-400 mt-0.5 shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
