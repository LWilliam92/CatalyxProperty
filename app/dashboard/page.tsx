import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Dashboard from './ui/Dashboard'

export default async function DashboardPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return <Dashboard email={user.email} name={user.user_metadata?.full_name} />
}
