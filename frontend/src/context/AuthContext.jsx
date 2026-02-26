import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authAPI } from '../api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const loadUser = useCallback(async () => {
        const token = localStorage.getItem('access_token')
        if (!token) { setLoading(false); return }
        try {
            const res = await authAPI.profile()
            setUser(res.data)
        } catch {
            localStorage.removeItem('access_token')
            localStorage.removeItem('refresh_token')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => { loadUser() }, [loadUser])

    const login = async (credentials) => {
        const res = await authAPI.login(credentials)
        localStorage.setItem('access_token', res.data.tokens.access)
        localStorage.setItem('refresh_token', res.data.tokens.refresh)
        setUser(res.data.user)
        return res.data.user
    }

    const register = async (data) => {
        const res = await authAPI.register(data)
        localStorage.setItem('access_token', res.data.tokens.access)
        localStorage.setItem('refresh_token', res.data.tokens.refresh)
        setUser(res.data.user)
        return res.data.user
    }

    const logout = async () => {
        try {
            const refresh = localStorage.getItem('refresh_token')
            if (refresh) await authAPI.logout(refresh)
        } catch { }
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        setUser(null)
    }

    const isAdmin = user?.role === 'admin'
    const isAuthenticated = !!user

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
