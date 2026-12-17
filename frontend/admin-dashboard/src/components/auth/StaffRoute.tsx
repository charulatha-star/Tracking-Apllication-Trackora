import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

/** The staff area (admin / manager / team lead / super-admin). Employees and guests are redirected. */
export function StaffRoute() {
  const role = useAuthStore((s) => s.user?.role)
  if (role === 'EMPLOYEE') return <Navigate to="/me" replace />
  if (role === 'GUEST') return <Navigate to="/guest/rooms" replace />
  return <Outlet />
}
