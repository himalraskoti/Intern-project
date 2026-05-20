import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAppSelector } from '../redux/hooks'

export default function AdminRoute({ children }: { children: ReactNode }) {
  const { user } = useAppSelector((s) => s.auth)
  if (!user) return <Navigate to="/login" replace />
  if (!user.isAdmin) return <Navigate to="/" replace />
  return <>{children}</>
}

