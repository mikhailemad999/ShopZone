import { useState, useEffect } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function AdminLayout() {
    const { user, logout, isAdmin } = useAuth()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await logout()
        navigate('/login')
    }

    const navItems = [
        { to: '/admin/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
        { to: '/admin/products', icon: 'bi-box-seam', label: 'Products' },
        { to: '/admin/orders', icon: 'bi-receipt', label: 'Orders' },
        { to: '/products', icon: 'bi-shop', label: 'View Store' },
    ]

    return (
        <div style={{ display: 'flex', minHeight: 'calc(100vh - 70px)' }}>
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div style={{ padding: '0 1.5rem 1.5rem', borderBottom: '1px solid var(--dark-border)', marginBottom: '1rem' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Admin Panel</p>
                    <p style={{ color: 'var(--text-primary)', fontWeight: '600', margin: 0 }}>{user?.username}</p>
                    <span style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>Administrator</span>
                </div>
                {navItems.map(item => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    >
                        <i className={`bi ${item.icon}`}></i>
                        {item.label}
                    </NavLink>
                ))}
                <button onClick={handleLogout} className="sidebar-link" style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', marginTop: 'auto', color: '#ff4757' }}>
                    <i className="bi bi-box-arrow-right"></i>Logout
                </button>
            </aside>

            {/* Content */}
            <main className="admin-content">
                <Outlet />
            </main>
        </div>
    )
}
