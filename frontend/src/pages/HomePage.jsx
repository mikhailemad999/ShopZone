import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function HomePage() {
    const { isAuthenticated, isAdmin } = useAuth()

    const features = [
        { icon: '🛍️', title: 'Wide Selection', desc: 'Thousands of products across multiple categories' },
        { icon: '🔒', title: 'Secure Checkout', desc: 'JWT-protected transactions and safe payments' },
        { icon: '🚀', title: 'Fast Delivery', desc: 'Quick shipping to your doorstep' },
        { icon: '💬', title: '24/7 Support', desc: 'Always here to help you' },
    ]

    return (
        <div style={{ minHeight: '100vh', background: 'var(--dark)' }}>
            {/* Hero */}
            <div className="hero-section">
                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <h1 className="hero-title fade-in-up">
                        Shop the <span className="hero-gradient-text">Future</span><br />
                        Today
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '500px', margin: '0 auto 2.5rem', lineHeight: '1.7' }} className="fade-in-up fade-in-up-delay-1">
                        Discover premium products with an exceptional shopping experience powered by modern technology.
                    </p>
                    <div className="d-flex gap-3 justify-content-center flex-wrap fade-in-up fade-in-up-delay-2">
                        <Link to="/products" className="btn-primary-custom" style={{ padding: '0.9rem 2.5rem', fontSize: '1.05rem' }}>
                            <i className="bi bi-grid me-2"></i>Shop Now
                        </Link>
                        {!isAuthenticated && (
                            <Link to="/register" className="btn-outline-custom" style={{ padding: '0.9rem 2.5rem', fontSize: '1.05rem' }}>
                                <i className="bi bi-person-plus me-2"></i>Join Free
                            </Link>
                        )}
                        {isAdmin && (
                            <Link to="/admin/dashboard" className="btn-outline-custom" style={{ padding: '0.9rem 2.5rem', fontSize: '1.05rem' }}>
                                <i className="bi bi-speedometer2 me-2"></i>Dashboard
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="container py-5">
                <div className="text-center mb-5">
                    <h2 className="section-title text-gradient">Why ShopZone?</h2>
                    <p className="section-subtitle">Built with cutting-edge technology for the best experience</p>
                </div>
                <div className="row g-4">
                    {features.map((f, i) => (
                        <div key={i} className={`col-md-6 col-lg-3 fade-in-up fade-in-up-delay-${i % 3 + 1}`}>
                            <div className="card-custom text-center" style={{ padding: '2rem 1.5rem' }}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{f.icon}</div>
                                <h5 style={{ color: 'var(--text-primary)', fontWeight: '700', marginBottom: '0.5rem' }}>{f.title}</h5>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tech Stack Banner */}
            <div style={{ background: 'var(--dark-card)', borderTop: '1px solid var(--dark-border)', borderBottom: '1px solid var(--dark-border)', padding: '3rem 0' }}>
                <div className="container text-center">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.5rem' }}>Powered By</p>
                    <div className="d-flex flex-wrap justify-content-center gap-4">
                        {['React', 'Django', 'REST API', 'JWT Auth', 'Bootstrap', 'Chart.js'].map(tech => (
                            <span key={tech} style={{
                                background: 'rgba(108,99,255,0.15)', border: '1px solid rgba(108,99,255,0.3)',
                                color: 'var(--primary-light)', padding: '0.5rem 1.2rem', borderRadius: '20px',
                                fontWeight: '600', fontSize: '0.9rem'
                            }}>{tech}</span>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA */}
            {!isAuthenticated && (
                <div className="container py-5 text-center">
                    <h2 className="section-title mb-3">Ready to Start Shopping?</h2>
                    <p className="section-subtitle mb-4">Join thousands of happy customers today</p>
                    <Link to="/register" className="btn-primary-custom" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                        <i className="bi bi-rocket-takeoff me-2"></i>Get Started Free
                    </Link>
                </div>
            )}

            {/* Footer */}
            <footer style={{ background: 'var(--dark-card)', borderTop: '1px solid var(--dark-border)', padding: '2rem 0', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.9rem' }}>
                    © 2026 ShopZone — Built with React + Django REST Framework
                </p>
            </footer>
        </div>
    )
}
