import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import LoginForm from './ui/LoginForm'

export default async function LoginPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-xl">
        <div className="flex flex-col items-center">
          <div className="mb-7 flex items-center gap-4">
            <div className="h-16 w-16">
              <svg
                viewBox="0 0 64 64"
                className="h-full w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 30.5L32 12l22 18.5v21.5c0 1.7-1.3 3-3 3H13c-1.7 0-3-1.3-3-3V30.5Z"
                  stroke="#e11d48"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M24 55V39c0-1.1.9-2 2-2h12c1.1 0 2 .9 2 2v16"
                  stroke="#e11d48"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 54c8.5-6.3 27.5-6.3 36 0"
                  stroke="#e11d48"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M41 24h8"
                  stroke="#e11d48"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="leading-none">
              <div className="text-4xl font-semibold tracking-tight text-white">
                Catalyx
              </div>
              <div className="mt-2 text-[11px] tracking-[0.3em] text-white/70">
                PROPERTY SYSTEM
              </div>
            </div>
          </div>

          <div className="relative mb-8 w-full">
            <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-white/10" />
          </div>

          <div className="w-full max-w-md">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  )
}
