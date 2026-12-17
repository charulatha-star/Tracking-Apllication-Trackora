import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

/** The employee self-service area (/me/*). Guests and staff accounts are redirected to their own areas. */
export function EmployeeRoute() {
  const role = useAuthStore((s) => s.user?.role)
  if (role === 'GUEST') return <Navigate to="/guest/rooms" replace />
  if (role !== 'EMPLOYEE') return <Navigate to="/dashboard" replace />
  return <Outlet />
}
