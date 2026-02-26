import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ username: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const user = await login(form)
            navigate(user.role === 'admin' ? '/admin/dashboard' : '/products')
        } catch (err) {
            setError(err.response?.data?.non_field_errors?.[0] || 'Invalid credentials. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card fade-in-up">
                <div className="text-center mb-4">
                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🛍️</div>
                    <h1 className="auth-title">Welcome Back</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Sign in to your ShopZone account</p>
                </div>

                {error && (
                    <div className="alert-custom alert-error-custom mb-3">
                        <i className="bi bi-exclamation-circle me-2"></i>{error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label-custom">Username</label>
                        <input
                            id="login-username"
                            type="text"
                            className="form-control-custom"
                            placeholder="Enter your username"
                            value={form.username}
                            onChange={e => setForm({ ...form, username: e.target.value })}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="form-label-custom">Password</label>
                        <input
                            id="login-password"
                            type="password"
                            className="form-control-custom"
                            placeholder="Enter your password"
                            value={form.password}
                            onChange={e => setForm({ ...form, password: e.target.value })}
                            required
                        />
                    </div>
                    <button
                        id="login-submit"
                        type="submit"
                        className="btn-primary-custom w-100 justify-content-center"
                        disabled={loading}
                        style={{ padding: '0.8rem' }}
                    >
                        {loading ? <><span className="spinner-border spinner-border-sm me-2"></span>Signing in...</> : 'Sign In'}
                    </button>
                </form>

                <hr className="divider" />
                <p className="text-center" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Don't have an account?{' '}
                    <Link to="/register" style={{ color: 'var(--primary-light)', fontWeight: '600' }}>Create one</Link>
                </p>

                <div className="mt-3 p-3" style={{ background: 'rgba(108,99,255,0.1)', borderRadius: '10px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <strong style={{ color: 'var(--text-secondary)' }}>Demo accounts:</strong><br />
                    Admin: <code style={{ color: 'var(--accent)' }}>admin / Admin1234!</code><br />
                    Customer: <code style={{ color: 'var(--accent)' }}>customer / Customer1234!</code>
                </div>
            </div>
        </div>
    )
}
