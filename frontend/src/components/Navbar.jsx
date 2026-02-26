import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
    const { user, logout, isAdmin, isAuthenticated } = useAuth()
    const { cartCount } = useCart()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await logout()
        navigate('/login')
    }

    return (
        <nav className="navbar-custom">
            <div className="container">
                <div className="d-flex align-items-center justify-content-between w-100">
                    {/* Brand */}
                    <Link to="/" className="navbar-brand-custom">
                        <i className="bi bi-bag-heart-fill me-2" style={{ fontSize: '1.4rem' }}></i>
                        ShopZone
                    </Link>

                    {/* Nav Links */}
                    <div className="d-flex align-items-center gap-2">
                        <NavLink to="/products" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                            <i className="bi bi-grid me-1"></i>Products
                        </NavLink>

                        {isAuthenticated && !isAdmin && (
                            <NavLink to="/cart" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`} style={{ position: 'relative' }}>
                                <i className="bi bi-cart3 me-1"></i>Cart
                                {cartCount > 0 && (
                                    <span style={{
                                        position: 'absolute', top: '-6px', right: '-6px',
                                        background: 'var(--secondary)', color: 'white',
                                        borderRadius: '50%', width: '18px', height: '18px',
                                        fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontWeight: '700'
                                    }}>{cartCount}</span>
                                )}
                            </NavLink>
                        )}

                        {isAuthenticated && !isAdmin && (
                            <NavLink to="/orders" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                                <i className="bi bi-box-seam me-1"></i>Orders
                            </NavLink>
                        )}

                        {isAdmin && (
                            <NavLink to="/admin/dashboard" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                                <i className="bi bi-speedometer2 me-1"></i>Dashboard
                            </NavLink>
                        )}
                    </div>

                    {/* Auth */}
                    <div className="d-flex align-items-center gap-2">
                        {isAuthenticated ? (
                            <>
                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                    <i className="bi bi-person-circle me-1"></i>
                                    {user?.username}
                                    {isAdmin && <span className="ms-1" style={{ color: 'var(--accent)', fontSize: '0.75rem' }}>(Admin)</span>}
                                </span>
                                <button onClick={handleLogout} className="btn-outline-custom" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
                                    <i className="bi bi-box-arrow-right"></i> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn-outline-custom" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>Login</Link>
                                <Link to="/register" className="btn-primary-custom" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>Register</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
