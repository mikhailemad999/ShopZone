import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function ProtectedRoute({ children, adminOnly = false }) {
    const { isAuthenticated, isAdmin, loading } = useAuth()

    if (loading) return (
        <div className="spinner-custom" style={{ minHeight: '60vh' }}>
            <div className="spinner-ring"></div>
        </div>
    )

    if (!isAuthenticated) return <Navigate to="/login" replace />
    if (adminOnly && !isAdmin) return <Navigate to="/" replace />

    return children
}

export function GuestRoute({ children }) {
    const { isAuthenticated, loading } = useAuth()
    if (loading) return null
    if (isAuthenticated) return <Navigate to="/" replace />
    return children
}
