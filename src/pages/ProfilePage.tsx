import { useAuth } from '../context/AuthContext'

export default function ProfilePage() {
  const { user, logout } = useAuth()

  return (
    <div className="flex flex-1 flex-col gap-4 px-4 py-6">
      <header className="space-y-1">
        <p className="text-sm text-slate-500">Conta</p>
        <h1 className="text-2xl font-bold tracking-tight">Perfil</h1>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center">
            <span className="text-emerald-700 font-semibold">
              {user?.nome.charAt(0) ?? '?'}
            </span>
          </div>
          <div>
            <p className="font-semibold text-slate-900">{user?.nome ?? 'Usuário'}</p>
            <p className="text-sm text-slate-500">{user?.email ?? ''}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <button
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Sair da conta
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Sobre o APP MOTO</h3>
        <p className="text-sm text-slate-500">
          Aplicativo demonstrativo para motoboys identificar regiões com maior concentração de pedidos de entrega.
        </p>
        <p className="mt-2 text-xs text-slate-400">
          Versão 1.0.0 - MVP • Dados simulados
        </p>
      </div>
    </div>
  )
}
