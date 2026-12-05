interface StatCardProps {
  label: string
  value: string
  icon: React.ReactNode
  color?: string
}

export function StatCard({ label, value, icon, color = 'text-slate-600' }: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-slate-100 ${color}`}>{icon}</div>
        <div>
          <p className="text-xs text-slate-500">{label}</p>
          <p className="text-lg font-semibold text-slate-900">{value}</p>
        </div>
      </div>
    </div>
  )
}
