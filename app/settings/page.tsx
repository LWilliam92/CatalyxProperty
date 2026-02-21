import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Settings from './ui/Settings'

export default async function SettingsPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return <Settings email={user.email} name={user.user_metadata?.full_name} />
}
