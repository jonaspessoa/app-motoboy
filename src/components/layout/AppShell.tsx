import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav'

export default function AppShell() {
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col pb-24">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
