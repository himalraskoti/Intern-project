import { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAppSelector } from '../redux/hooks'

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user } = useAppSelector((s) => s.auth)
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <>{children}</>
}

