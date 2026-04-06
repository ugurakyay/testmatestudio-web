# Testmate Studio — Landing Page

Next.js 14 + Tailwind CSS ile yazılmış landing page.

## Kurulum

```bash
npm install
cp .env.example .env.local
npm run dev
# → http://localhost:3000
```

`.env.local` içinde `NEXT_PUBLIC_SUPABASE_URL` ve `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` değerlerini doldurun.

## Deploy (Vercel — Önerilen)

### 1. GitHub'a yükleyin

```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/KULLANICI_ADINIZ/testmatestudio-web.git
git push -u origin main
```

### 2. Vercel'e bağlayın

1. https://vercel.com adresine gidin
2. "Add New Project" → GitHub reponuzu seçin
3. Framework: Next.js (otomatik algılar)
4. "Deploy" butonuna tıklayın
5. ~2 dakikada deploy tamamlanır

### 3. Domain bağlayın

1. Vercel dashboard → Project → Settings → Domains
2. "testmatestudio.online" ekleyin
3. Domain sağlayıcınızda (Namecheap, Cloudflare vb.) DNS ayarlarını yapın:
   - Type: CNAME
   - Name: @
   - Value: cname.vercel-dns.com
4. SSL otomatik aktif olur

## Proje yapısı

```
app/
├── layout.tsx      # Root layout, metadata
├── page.tsx        # Ana sayfa
├── globals.css     # Global stiller + Google Fonts
├── login/
│   └── page.tsx    # Giriş sayfası
└── signup/
    └── page.tsx    # Kayıt sayfası

components/
├── Navbar.tsx      # Üst navigasyon
├── Hero.tsx        # Hero section
├── HowItWorks.tsx  # 4 katmanlı pipeline açıklaması
├── Features.tsx    # Özellikler grid'i
├── Pricing.tsx     # Fiyatlandırma kartları
└── Footer.tsx      # CTA + footer
```

## Sonraki adımlar

- [x] Login/Signup formlarını Supabase Auth'a bağlayın
- [ ] Stripe entegrasyonu ekleyin (pricing butonları)
- [ ] Dashboard sayfasını Cloud reposundan taşıyın
- [ ] `/docs` sayfası ekleyin
