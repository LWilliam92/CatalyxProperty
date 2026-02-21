import LogoutButton from './LogoutButton'
import Link from 'next/link'

function initialsFromName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? 'U'
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] : ''
  return (first + last).toUpperCase()
}

function displayNameFromEmail(email?: string | null) {
  if (!email) return 'User'
  const left = email.split('@')[0] ?? 'User'
  const withSpaces = left.replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return withSpaces
}

export default function Dashboard({
  email,
  name,
}: {
  email?: string | null
  name?: string | null
}) {
  const displayName = name ?? displayNameFromEmail(email)
  const initials = initialsFromName(displayName)

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-[1200px] px-6 py-6">
        <div className="grid grid-cols-[260px_1fr] gap-6">
          <aside className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
            <div className="border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-red/15 text-accent-red">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 11.5 12 5l8 6.5V20a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20v-8.5Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 21v-6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold tracking-wide text-white/90">
                    Catalyx
                  </div>
                  <div className="text-[10px] tracking-[0.25em] text-white/55">
                    PROPERTY SYSTEM
                  </div>
                </div>
              </div>
            </div>

            <nav className="px-3 py-4">
              <div className="space-y-1">
                <Link
                  className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm text-white/90 hover:bg-white/10"
                  href="/dashboard"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 text-white/75"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4 11.5 12 5l8 6.5V20a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20v-8.5Z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    Dashboard
                  </span>
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-red px-2 text-[11px] font-semibold text-white">
                    4
                  </span>
                </Link>

                <a
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white"
                  href="#"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 text-white/75"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7 8h10M7 12h7M7 16h5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M6 4h12a2 2 0 0 1 2 2v14l-3-2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    Leads
                  </span>
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-red/90 px-2 text-[11px] font-semibold text-white">
                    4
                  </span>
                </a>

                <a
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white"
                  href="#"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                      <div className="flex h-5 w-5 items-center justify-center rounded bg-[#1877F2]/25 text-[10px] font-bold text-[#66a3ff]">
                        f
                      </div>
                    </span>
                    <span>
                      <div>Auto Post</div>
                      <div className="text-xs text-white/45">(Facebook)</div>
                    </span>
                  </span>
                </a>

                <a
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white"
                  href="#"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                      <div className="h-5 w-5 rounded bg-gradient-to-tr from-[#ff4d4d]/20 via-[#b32fff]/20 to-[#3b82f6]/20" />
                    </span>
                    <span>
                      <div>Auto Post</div>
                      <div className="text-xs text-white/45">(Instagram)</div>
                    </span>
                  </span>
                </a>

                <a
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white"
                  href="#"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366]/20 text-[11px] font-semibold text-[#7CFFB5]">
                        W
                      </div>
                    </span>
                    WhatsApp
                    <span className="text-white/45">Business Setup</span>
                  </span>
                </a>

                <a
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white"
                  href="#"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 text-white/75"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M6 8h12M6 12h12M6 16h8"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M5 5h14v14H5z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    SMS Campaign
                  </span>
                </a>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-white/60 hover:bg-white/10 hover:text-white"
                  href="/settings"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 text-white/65"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 15.5a3.5 3.5 0 1 0-3.5-3.5 3.5 3.5 0 0 0 3.5 3.5Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M19.4 15a8 8 0 1 0 0-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  Settings
                </Link>
              </div>
            </nav>
          </aside>

          <section>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <div className="text-2xl font-semibold text-white/90">
                    Welcome back, {displayName}!{' '}
                    <span aria-hidden="true">👋</span>
                  </div>
                  <div className="mt-1 text-sm text-white/55">
                    Never lose a property lead again.
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 22c2 0 3-1 3-2H9c0 1 1 2 3 2Z"
                        fill="currentColor"
                        opacity="0.65"
                      />
                      <path
                        d="M18 16H6c1.2-1.5 2-3.3 2-6a4 4 0 1 1 8 0c0 2.7.8 4.5 2 6Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent-red" />
                  </button>

                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                      {initials}
                    </div>
                    <div className="leading-tight">
                      <div className="text-sm font-semibold text-white/90">
                        {displayName}
                      </div>
                      <div className="text-xs text-white/55">Admin</div>
                    </div>
                  </div>

                  <LogoutButton />
                </div>
              </div>

              <div className="px-6 py-6">
                <div className="grid grid-cols-4 gap-4">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#d22f3c] to-[#a11723] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
                    <div className="flex items-center gap-3 text-sm font-semibold text-white/90">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                        🔥
                      </span>
                      Leads Need Follow-Up
                    </div>
                    <div className="mt-4 text-5xl font-semibold text-white">4</div>
                    <div className="mt-2 text-sm text-white/85">needs follow-up</div>
                    <div className="mt-3 text-xs text-white/80">
                      Follow up to close the deal!
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#2b62ff] to-[#1342c7] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
                    <div className="flex items-center gap-3 text-sm font-semibold text-white/90">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M6 7h12v8H9l-3 3V7Z"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      New Leads Today
                    </div>
                    <div className="mt-4 text-5xl font-semibold text-white">3</div>
                    <div className="mt-2 text-sm text-white/85">↑ 2 by noon</div>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#b133ff] to-[#6f2aa8] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
                    <div className="flex items-center gap-3 text-sm font-semibold text-white/90">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                        <div className="h-5 w-5 rounded bg-gradient-to-tr from-[#ff4d4d]/60 via-[#b32fff]/60 to-[#3b82f6]/60" />
                      </span>
                      FB Posts Scheduled
                    </div>
                    <div className="mt-4 text-5xl font-semibold text-white">6</div>
                    <div className="mt-2 text-sm text-white/85">↑ 1 this week</div>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#2bb673] to-[#1e8c58] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
                    <div className="flex items-center gap-3 text-sm font-semibold text-white/90">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[11px] font-semibold">
                          W
                        </div>
                      </span>
                      WhatsApp Replies
                    </div>
                    <div className="mt-4 text-5xl font-semibold text-white">5</div>
                    <div className="mt-2 text-sm text-white/85">↑ 8% today</div>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="text-lg font-semibold text-white/90">
                    Latest Activity
                  </div>
                  <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                    <div className="divide-y divide-white/10">
                      <ActivityRow
                        name="John Tan"
                        detail="New 3-bedroom condo, KL"
                        when="5 min ago"
                        color="from-[#2b62ff] to-[#1342c7]"
                        badge="✅"
                      />
                      <ActivityRow
                        name="Sarah Lim"
                        detail="Followed up"
                        when="Today"
                        color="from-[#d22f3c] to-[#a11723]"
                        badge="📌"
                      />
                      <ActivityRow
                        name="Amanda Ng"
                        detail="Existent at Mont Kiara"
                        when="Yesterday"
                        color="from-[#b133ff] to-[#6f2aa8]"
                        badge="📣"
                      />
                      <ActivityRow
                        name="Post Scheduled"
                        detail="New listing in Cheras"
                        when="Yesterday"
                        color="from-[#1877F2] to-[#0b4ab5]"
                        badge="f"
                        badgeIsText
                      />
                      <ActivityRow
                        name="Chong Wei"
                        detail="New Serviced apartment JB"
                        when="2 days ago"
                        color="from-[#2bb673] to-[#1e8c58]"
                        badge="💬"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 text-xs text-white/35">
                  Signed in as {email ?? 'unknown'}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function ActivityRow({
  name,
  detail,
  when,
  color,
  badge,
  badgeIsText,
}: {
  name: string
  detail: string
  when: string
  color: string
  badge: string
  badgeIsText?: boolean
}) {
  return (
    <div className="flex items-center justify-between px-5 py-4">
      <div className="flex items-center gap-4">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${color} shadow-[0_12px_25px_rgba(0,0,0,0.35)]`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-sm font-semibold text-white">
            {badgeIsText ? badge : badge}
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold text-white/90">{name}</div>
          <div className="mt-0.5 flex items-center gap-2 text-sm text-white/60">
            <span>{detail}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-xs text-white/45">{when}</div>
        <button
          type="button"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/65 hover:bg-white/10"
          aria-label="More"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 6h.01M12 12h.01M12 18h.01"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
