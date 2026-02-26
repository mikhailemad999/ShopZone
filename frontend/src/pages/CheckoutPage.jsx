import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ordersAPI } from '../api'
import { useCart } from '../context/CartContext'

export default function CheckoutPage() {
    const { cart, fetchCart } = useCart()
    const navigate = useNavigate()
    const [address, setAddress] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const items = cart?.items || []
    const total = cart?.total_price || 0

    const handleCheckout = async (e) => {
        e.preventDefault()
        if (!address.trim()) { setError('Please enter a shipping address.'); return }
        setLoading(true)
        setError('')
        try {
            const res = await ordersAPI.checkout(address)
            await fetchCart()
            navigate(`/orders/${res.data.id}`, { state: { success: true } })
        } catch (err) {
            setError(err.response?.data?.error || 'Checkout failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--dark)', padding: '3rem 0' }}>
            <div className="container">
                <h1 className="section-title mb-1"><i className="bi bi-credit-card me-2"></i>Checkout</h1>
                <p className="section-subtitle">Complete your order</p>

                {error && (
                    <div className="alert-custom alert-error-custom mb-4">
                        <i className="bi bi-exclamation-circle me-2"></i>{error}
                    </div>
                )}

                <div className="row g-4">
                    {/* Shipping Form */}
                    <div className="col-lg-7">
                        <div className="card-custom" style={{ padding: '2rem' }}>
                            <h4 style={{ color: 'var(--text-primary)', fontWeight: '700', marginBottom: '1.5rem' }}>
                                <i className="bi bi-geo-alt me-2"></i>Shipping Information
                            </h4>
                            <form onSubmit={handleCheckout}>
                                <div className="mb-4">
                                    <label className="form-label-custom">Full Shipping Address</label>
                                    <textarea
                                        id="shipping-address"
                                        className="form-control-custom"
                                        rows={4}
                                        placeholder="Enter your complete shipping address including city, state, and zip code..."
                                        value={address}
                                        onChange={e => setAddress(e.target.value)}
                                        required
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>

                                <div className="p-3 mb-4" style={{ background: 'rgba(67,233,123,0.1)', borderRadius: '10px', border: '1px solid rgba(67,233,123,0.2)' }}>
                                    <div className="d-flex align-items-center gap-2" style={{ color: '#43e97b', fontWeight: '600' }}>
                                        <i className="bi bi-shield-check"></i>
                                        <span>Secure Checkout — Your data is protected</span>
                                    </div>
                                </div>

                                <button
                                    id="place-order-btn"
                                    type="submit"
                                    className="btn-primary-custom w-100 justify-content-center"
                                    style={{ padding: '1rem', fontSize: '1.05rem' }}
                                    disabled={loading || items.length === 0}
                                >
                                    {loading
                                        ? <><span className="spinner-border spinner-border-sm me-2"></span>Placing Order...</>
                                        : <><i className="bi bi-check-circle me-2"></i>Place Order — ${parseFloat(total).toFixed(2)}</>
                                    }
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="col-lg-5">
                        <div className="order-summary-card">
                            <h4 style={{ color: 'var(--text-primary)', fontWeight: '700', marginBottom: '1.5rem' }}>
                                <i className="bi bi-bag me-2"></i>Order Items ({items.length})
                            </h4>
                            {items.map(item => (
                                <div key={item.id} className="d-flex justify-content-between align-items-center mb-3">
                                    <div>
                                        <p style={{ color: 'var(--text-primary)', fontWeight: '500', margin: 0, fontSize: '0.9rem' }}>{item.product.name}</p>
                                        <small style={{ color: 'var(--text-muted)' }}>Qty: {item.quantity}</small>
                                    </div>
                                    <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>${parseFloat(item.subtotal).toFixed(2)}</span>
                                </div>
                            ))}
                            <hr className="divider" />
                            <div className="d-flex justify-content-between">
                                <span style={{ fontWeight: '700', color: 'var(--text-primary)', fontSize: '1.1rem' }}>Total</span>
                                <span className="product-price" style={{ fontSize: '1.3rem' }}>${parseFloat(total).toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
