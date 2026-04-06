const features = [
  {
    icon: '🛡',
    title: 'Güvenli otomatik düzeltme',
    desc: 'Ödeme ve auth akışlarında hiçbir zaman otomatik uygulamaz. Kritik testlerde insan onayı zorunlu.',
  },
  {
    icon: '📊',
    title: 'Merkezi cloud dashboard',
    desc: 'Tüm healing olaylarını, confidence skorlarını ve hangi stratejinin en çok işe yaradığını görün.',
  },
  {
    icon: '⚡',
    title: 'Sıfır config kurulum',
    desc: 'Tek satır import değişikliği. Playwright config\'inize dokunmanıza gerek yok.',
  },
  {
    icon: '🔍',
    title: 'ESLint entegrasyonu',
    desc: 'Kırılgan CSS selector\'larını yazmadan önce engeller. div > span:nth-child(2) artık geçemez.',
  },
  {
    icon: '🏗',
    title: 'AST tabanlı analiz',
    desc: 'Test dosyalarınızı parse ederek hangi locator\'ların risk altında olduğunu önceden tespit eder.',
  },
  {
    icon: '📋',
    title: 'Detaylı healing raporu',
    desc: 'Her onarım girişimi: orijinal selector, önerilen düzeltme, skor, strateji ve otomatik uygulama durumu.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-28 px-6 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-brand-400 text-sm font-semibold tracking-widest uppercase mb-3">Özellikler</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Rakiplerden farkı nedir?</h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Healenium ve Applitools&apos;tan farklı olarak Playwright-native, açık kaynak ve güvenlik-odaklı tasarlanmıştır.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-white/8 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/12 p-6 transition-all"
            >
              <div className="text-2xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-base mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
