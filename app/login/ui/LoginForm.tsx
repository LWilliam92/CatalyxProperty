'use client'

import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/browser'

export default function LoginForm() {
  const router = useRouter()
  const supabase = useMemo(() => createClient(), [])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (signInError) {
      setError(signInError.message)
      setSubmitting(false)
      return
    }

    router.replace('/dashboard')
    router.refresh()
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="rounded-md border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex items-center gap-3 px-4 py-3">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-white/70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M4 20c1.7-4 14.3-4 16 0"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            className="w-full bg-transparent text-sm text-white placeholder:text-white/55 outline-none"
            type="text"
            autoComplete="email"
            value={email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            placeholder="Username"
            required
          />
        </div>
      </div>

      <div className="rounded-md border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex items-center gap-3 px-4 py-3">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-white/70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 11V8a5 5 0 0 1 10 0v3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M6 11h12v9H6z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M12 15v2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            className="w-full bg-transparent text-sm text-white placeholder:text-white/55 outline-none"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
        </div>
      </div>

      {error ? (
        <div className="rounded-md border border-accent-red/30 bg-accent-red/10 px-3 py-2 text-sm text-white/85">
          {error}
        </div>
      ) : null}

      <button
        disabled={submitting}
        type="submit"
        className="w-full rounded-md bg-gradient-to-b from-[#c81e2a] to-[#9f1520] py-3 text-base font-semibold text-white shadow-[0_10px_25px_rgba(0,0,0,0.35)] hover:from-[#d52231] hover:to-[#a81621] focus:outline-none focus:ring-2 focus:ring-accent-red/30 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Logging in…' : 'Login'}
      </button>

      <div className="pt-1 text-center">
        <a className="text-sm text-white/65 underline underline-offset-4 decoration-white/20 hover:text-white hover:decoration-white/40" href="#">
          Forgot Password?
        </a>
      </div>
    </form>
  )
}
