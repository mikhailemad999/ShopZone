import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ordersAPI } from '../api'
import Spinner from '../components/Spinner'

export default function OrdersPage() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const location = useLocation()

    useEffect(() => {
        ordersAPI.list()
            .then(r => setOrders(r.data.results || r.data))
            .catch(() => setOrders([]))
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <Spinner />

    return (
        <div style={{ minHeight: '100vh', background: 'var(--dark)', padding: '3rem 0' }}>
            <div className="container">
                <h1 className="section-title mb-1"><i className="bi bi-box-seam me-2"></i>My Orders</h1>
                <p className="section-subtitle">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>

                {orders.length === 0 ? (
                    <div className="empty-state">
                        <i className="bi bi-box d-block"></i>
                        <h3>No orders yet</h3>
                        <p>Start shopping to see your orders here</p>
                        <Link to="/products" className="btn-primary-custom mt-3">
                            <i className="bi bi-grid me-2"></i>Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="d-flex flex-column gap-3">
                        {orders.map(order => (
                            <div key={order.id} className="card-custom" style={{ padding: '1.5rem' }}>
                                <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                                    <div>
                                        <h5 style={{ color: 'var(--text-primary)', fontWeight: '700', marginBottom: '0.3rem' }}>
                                            Order #{order.id}
                                        </h5>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>
                                            <i className="bi bi-calendar me-1"></i>
                                            {new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                        </p>
                                    </div>
                                    <div className="d-flex align-items-center gap-3">
                                        <span className={`status-badge status-${order.status}`}>{order.status}</span>
                                        <span className="product-price" style={{ fontSize: '1.2rem' }}>${parseFloat(order.total_price).toFixed(2)}</span>
                                    </div>
                                </div>

                                <hr className="divider" />

                                <div className="d-flex flex-wrap gap-2 mb-3">
                                    {(order.items || []).map(item => (
                                        <span key={item.id} style={{
                                            background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
                                            borderRadius: '8px', padding: '0.3rem 0.8rem', fontSize: '0.85rem', color: 'var(--text-secondary)'
                                        }}>
                                            {item.quantity}× {item.product_name}
                                        </span>
                                    ))}
                                </div>

                                <div className="d-flex justify-content-between align-items-center">
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>
                                        <i className="bi bi-geo-alt me-1"></i>{order.shipping_address}
                                    </p>
                                    <Link to={`/orders/${order.id}`} className="btn-outline-custom" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>
                                        View Details <i className="bi bi-arrow-right ms-1"></i>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
