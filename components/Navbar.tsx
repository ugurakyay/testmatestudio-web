'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabaseClient'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [isSigningOut, setIsSigningOut] = useState(false)

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user ?? null)
    }

    loadUser()

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const handleSignOut = async () => {
    setIsSigningOut(true)
    await supabase.auth.signOut()
    setUser(null)
    setOpen(false)
    setIsSigningOut(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0A0F0D]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-brand-400 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7 L5 10 L12 3" stroke="#0A0F0D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-semibold text-[15px] tracking-tight">
            testmate<span className="text-brand-400">studio</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#how" className="text-sm text-white/50 hover:text-white/80 transition-colors">Nasıl çalışır</Link>
          <Link href="#features" className="text-sm text-white/50 hover:text-white/80 transition-colors">Özellikler</Link>
          <Link href="#pricing" className="text-sm text-white/50 hover:text-white/80 transition-colors">Fiyatlar</Link>
          <Link href="#docs" className="text-sm text-white/50 hover:text-white/80 transition-colors">Dökümanlar</Link>
        </div>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-xs text-white/50 max-w-[180px] truncate">{user.email}</span>
              <button
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="text-sm border border-white/15 hover:border-white/30 text-white/80 px-4 py-2 rounded-lg transition-colors disabled:opacity-60"
              >
                Çıkış yap
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm text-white/60 hover:text-white transition-colors px-4 py-2"
              >
                Giriş yap
              </Link>
              <Link
                href="/signup"
                className="text-sm bg-brand-400 hover:bg-brand-600 text-white px-4 py-2 rounded-lg transition-colors font-medium"
              >
                Ücretsiz başla
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white/60 hover:text-white"
          onClick={() => setOpen(!open)}
          aria-label="Menü"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            {open
              ? <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
              : <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/5 bg-[#0A0F0D] px-6 py-4 flex flex-col gap-4">
          <Link href="#how" className="text-sm text-white/60" onClick={() => setOpen(false)}>Nasıl çalışır</Link>
          <Link href="#features" className="text-sm text-white/60" onClick={() => setOpen(false)}>Özellikler</Link>
          <Link href="#pricing" className="text-sm text-white/60" onClick={() => setOpen(false)}>Fiyatlar</Link>
          <Link href="#docs" className="text-sm text-white/60" onClick={() => setOpen(false)}>Dökümanlar</Link>
          <hr className="border-white/10"/>
          {user ? (
            <>
              <p className="text-xs text-white/50">{user.email}</p>
              <button
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="text-sm border border-white/15 text-white px-4 py-2 rounded-lg text-center font-medium disabled:opacity-60"
              >
                Çıkış yap
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm text-white/60" onClick={() => setOpen(false)}>Giriş yap</Link>
              <Link href="/signup" className="text-sm bg-brand-400 text-white px-4 py-2 rounded-lg text-center font-medium" onClick={() => setOpen(false)}>Ücretsiz başla</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
