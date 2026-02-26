import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
    const { register } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ username: '', email: '', password: '', password2: '', phone: '', address: '' })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErrors({})
        setLoading(true)
        try {
            await register(form)
            navigate('/products')
        } catch (err) {
            setErrors(err.response?.data || { non_field_errors: ['Registration failed.'] })
        } finally {
            setLoading(false)
        }
    }

    const field = (key, label, type = 'text', placeholder = '') => (
        <div className="mb-3">
            <label className="form-label-custom">{label}</label>
            <input
                id={`register-${key}`}
                type={type}
                className="form-control-custom"
                placeholder={placeholder || label}
                value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
                required={['username', 'email', 'password', 'password2'].includes(key)}
            />
            {errors[key] && <small style={{ color: '#ff4757' }}>{errors[key]}</small>}
        </div>
    )

    return (
        <div className="auth-container" style={{ padding: '2rem 1rem' }}>
            <div className="auth-card fade-in-up" style={{ maxWidth: '520px' }}>
                <div className="text-center mb-4">
                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>✨</div>
                    <h1 className="auth-title">Create Account</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Join ShopZone today</p>
                </div>

                {errors.non_field_errors && (
                    <div className="alert-custom alert-error-custom mb-3">
                        <i className="bi bi-exclamation-circle me-2"></i>
                        {errors.non_field_errors[0]}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-6">{field('username', 'Username', 'text', 'johndoe')}</div>
                        <div className="col-6">{field('email', 'Email', 'email', 'john@email.com')}</div>
                    </div>
                    {field('password', 'Password', 'password', 'Min 8 characters')}
                    {field('password2', 'Confirm Password', 'password', 'Repeat password')}
                    <div className="row">
                        <div className="col-6">{field('phone', 'Phone (optional)', 'tel', '+1 234 567 890')}</div>
                        <div className="col-6">{field('address', 'Address (optional)', 'text', '123 Main St')}</div>
                    </div>
                    <button
                        id="register-submit"
                        type="submit"
                        className="btn-primary-custom w-100 justify-content-center mt-2"
                        disabled={loading}
                        style={{ padding: '0.8rem' }}
                    >
                        {loading ? <><span className="spinner-border spinner-border-sm me-2"></span>Creating...</> : 'Create Account'}
                    </button>
                </form>

                <hr className="divider" />
                <p className="text-center" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ color: 'var(--primary-light)', fontWeight: '600' }}>Sign in</Link>
                </p>
            </div>
        </div>
    )
}
