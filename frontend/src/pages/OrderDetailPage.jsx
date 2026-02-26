import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { ordersAPI } from '../api'
import Spinner from '../components/Spinner'

export default function OrderDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const location = useLocation()
    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)
    const success = location.state?.success

    useEffect(() => {
        ordersAPI.detail(id)
            .then(r => setOrder(r.data))
            .catch(() => navigate('/orders'))
            .finally(() => setLoading(false))
    }, [id])

    if (loading) return <Spinner />
    if (!order) return null

    return (
        <div style={{ minHeight: '100vh', background: 'var(--dark)', padding: '3rem 0' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <button onClick={() => navigate('/orders')} className="btn-outline-custom mb-4">
                    <i className="bi bi-arrow-left"></i> Back to Orders
                </button>

                {success && (
                    <div className="alert-custom alert-success-custom mb-4 fade-in-up">
                        <i className="bi bi-check-circle-fill me-2"></i>
                        <strong>Order placed successfully!</strong> Thank you for your purchase.
                    </div>
                )}

                <div className="card-custom" style={{ padding: '2rem' }}>
                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
                        <div>
                            <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
                                Order #{order.id}
                            </h1>
                            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                                Placed on {new Date(order.created_at).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                        </div>
                        <span className={`status-badge status-${order.status}`} style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
                            {order.status}
                        </span>
                    </div>

                    <hr className="divider" />

                    {/* Items */}
                    <h5 style={{ color: 'var(--text-primary)', fontWeight: '700', marginBottom: '1rem' }}>
                        <i className="bi bi-bag me-2"></i>Items Ordered
                    </h5>
                    <div className="d-flex flex-column gap-2 mb-4">
                        {(order.items || []).map(item => (
                            <div key={item.id} className="d-flex justify-content-between align-items-center p-3" style={{ background: 'rgba(108,99,255,0.05)', borderRadius: '10px', border: '1px solid rgba(108,99,255,0.1)' }}>
                                <div>
                                    <p style={{ color: 'var(--text-primary)', fontWeight: '600', margin: 0 }}>{item.product_name}</p>
                                    <small style={{ color: 'var(--text-muted)' }}>
                                        ${parseFloat(item.price).toFixed(2)} × {item.quantity}
                                    </small>
                                </div>
                                <span className="product-price">${parseFloat(item.subtotal).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <hr className="divider" />

                    {/* Summary */}
                    <div className="row g-4">
                        <div className="col-md-6">
                            <h6 style={{ color: 'var(--text-secondary)', fontWeight: '600', marginBottom: '0.5rem' }}>
                                <i className="bi bi-geo-alt me-1"></i>Shipping Address
                            </h6>
                            <p style={{ color: 'var(--text-primary)', margin: 0 }}>{order.shipping_address}</p>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <h6 style={{ color: 'var(--text-secondary)', fontWeight: '600', marginBottom: '0.5rem' }}>Order Total</h6>
                            <div className="product-price" style={{ fontSize: '2rem' }}>${parseFloat(order.total_price).toFixed(2)}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
