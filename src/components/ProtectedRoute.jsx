import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { currentUser, isCustomer } = useAuth()
  const location = useLocation()

  if (!currentUser || !isCustomer) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}
