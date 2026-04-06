 'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const { error: signinError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (signinError) {
      setError(signinError.message)
      setIsSubmitting(false)
      return
    }

    setIsSubmitting(false)
    router.push('/')
    router.refresh()
  }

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
          <h1 className="text-2xl font-bold mb-2">Giriş yap</h1>
          <p className="text-white/40 text-sm">Hesabınıza erişin</p>
        </div>

        <form onSubmit={handleLogin} className="rounded-2xl border border-white/8 bg-white/[0.03] p-7 space-y-4">
          <div>
            <label className="block text-sm text-white/60 mb-1.5">Email</label>
            <input
              type="email"
              placeholder="ad.soyad@sirket.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-400/60 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-1.5">Şifre</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-400/60 transition-colors"
            />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-400 hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold text-sm transition-colors"
          >
            Giriş yap
          </button>
          <p className="text-center text-sm text-white/30">
            Hesabınız yok mu?{' '}
            <Link href="/signup" className="text-brand-400 hover:text-brand-200 transition-colors">
              Ücretsiz kaydolun
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
