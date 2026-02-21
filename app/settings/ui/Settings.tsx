import Link from 'next/link'
import LogoutButton from '@/app/dashboard/ui/LogoutButton'
import type { ReactNode } from 'react'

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

export default function Settings({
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
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white"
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
                    <span className="text-white/45">Business</span>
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
                  className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2 text-sm text-white/90 hover:bg-white/10"
                  href="/settings"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 text-white/75"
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
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white/80">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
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
                  <div className="text-2xl font-semibold text-white/90">Settings</div>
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
                    <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-red px-1.5 text-[11px] font-semibold text-white">
                      3
                    </span>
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
                <div className="space-y-4">
                  <Card>
                    <CardHeader title="Profile" />
                    <div className="flex items-center justify-between gap-6">
                      <div className="flex items-center gap-4">
                        <div className="h-14 w-14 overflow-hidden rounded-full border border-white/10 bg-white/10" />
                        <div>
                          <div className="text-base font-semibold text-white/90">
                            {displayName}
                          </div>
                          <div className="mt-1 flex items-center gap-3 text-sm text-white/55">
                            <span>{email}</span>
                            <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/60">
                              Admin
                            </span>
                          </div>
                          <button
                            type="button"
                            className="mt-3 rounded-md border border-accent-red/25 bg-accent-red/10 px-3 py-2 text-sm text-accent-red hover:bg-accent-red/15"
                          >
                            Change Password
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="rounded-md border border-white/10 bg-gradient-to-b from-[#2b62ff] to-[#173cae] px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(0,0,0,0.35)] hover:from-[#3b76ff] hover:to-[#1b43bf]"
                      >
                        Edit Profile
                      </button>
                    </div>
                  </Card>

                  <Card>
                    <CardHeader title="Subscription Plan" />
                    <div className="flex items-center justify-between gap-6">
                      <div>
                        <div className="text-sm font-semibold text-white/90">
                          Growth Plan - RM79/month
                        </div>
                        <div className="mt-2 text-sm text-white/55">
                          Next billing date:{' '}
                          <span className="text-white/80">May 24, 2024</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          className="inline-flex items-center justify-center gap-2 rounded-md border border-white/10 bg-gradient-to-b from-[#2bb673] to-[#1e8c58] px-4 py-2 text-sm font-semibold text-white hover:from-[#33c57d] hover:to-[#229861]"
                        >
                          <span aria-hidden="true">✎</span>
                          Edit Plan
                        </button>
                        <button
                          type="button"
                          className="inline-flex items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85 hover:bg-white/10"
                        >
                          <span aria-hidden="true">≡</span>
                          Billing Details
                        </button>
                      </div>
                    </div>
                  </Card>

                  <div className="grid grid-cols-2 gap-4">
                    <Card>
                      <CardHeader title="Notifications" />
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 text-sm font-semibold text-white/85">
                              <input type="checkbox" defaultChecked className="accent-[#2b62ff]" />
                              Email Alerts
                            </div>
                            <div className="mt-2 space-y-1 text-sm text-white/55">
                              <div>New Leads</div>
                              <div>Lead Reminders</div>
                            </div>
                          </div>
                          <Toggle defaultOn />
                        </div>

                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 text-sm font-semibold text-white/85">
                              <input type="checkbox" defaultChecked className="accent-[#2b62ff]" />
                              In-App Alerts
                            </div>
                            <div className="mt-2 space-y-1 text-sm text-white/55">
                              <div>Pop-Up Notifications</div>
                            </div>
                          </div>
                          <Toggle defaultOn />
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2 text-sm font-semibold text-white/85">
                            <input type="checkbox" className="accent-[#2b62ff]" />
                            Sound
                          </div>
                          <Toggle />
                        </div>
                      </div>
                    </Card>

                    <Card>
                      <CardHeader title="Team Management" />
                      <div className="text-sm text-white/55">
                        Manage your team members and their permissions.
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                        <div className="flex items-center gap-3 text-sm font-semibold text-white/85">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                            <svg
                              viewBox="0 0 24 24"
                              className="h-5 w-5 text-white/70"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M8 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3Z"
                                stroke="currentColor"
                                strokeWidth="2"
                              />
                              <path
                                d="M17 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3Z"
                                stroke="currentColor"
                                strokeWidth="2"
                              />
                              <path
                                d="M2.5 20c.8-3.2 4.4-4.2 6.5-4.2S14.7 16.8 15.5 20"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                              <path
                                d="M12.5 20c.4-2.1 2.4-3.7 5.5-3.7 2.1 0 3.8.6 4.5 1.9"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            </svg>
                          </span>
                          Manage Team
                        </div>
                        <button
                          type="button"
                          className="rounded-md border border-white/10 bg-gradient-to-b from-[#2b62ff] to-[#173cae] px-4 py-2 text-sm font-semibold text-white hover:from-[#3b76ff] hover:to-[#1b43bf]"
                        >
                          Manage Team
                        </button>
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
      {children}
    </div>
  )
}

function CardHeader({ title }: { title: string }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-3 text-base font-semibold text-white/85">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5">
          <span className="h-4 w-4 rounded bg-white/20" />
        </span>
        {title}
      </div>
      <button
        type="button"
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-white/55 hover:bg-white/10"
        aria-label="Open"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  )
}

function Toggle({ defaultOn }: { defaultOn?: boolean }) {
  return (
    <button
      type="button"
      className={`relative h-6 w-12 rounded-full border border-white/10 transition-colors ${
        defaultOn ? 'bg-[#2bb673]/70' : 'bg-white/10'
      }`}
      aria-label="Toggle"
    >
      <span
        className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white transition-all ${
          defaultOn ? 'left-[26px]' : 'left-1'
        }`}
      />
    </button>
  )
}
