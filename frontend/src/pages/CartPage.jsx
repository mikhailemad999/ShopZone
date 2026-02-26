import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Spinner from '../components/Spinner'

export default function CartPage() {
    const { cart, updateItem, removeItem, clearCart } = useCart()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    if (!cart) return <Spinner />

    const items = cart.items || []

    return (
        <div style={{ minHeight: '100vh', background: 'var(--dark)', padding: '3rem 0' }}>
            <div className="container">
                <h1 className="section-title mb-1"><i className="bi bi-cart3 me-2"></i>Shopping Cart</h1>
                <p className="section-subtitle">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>

                {items.length === 0 ? (
                    <div className="empty-state">
                        <i className="bi bi-cart-x d-block"></i>
                        <h3>Your cart is empty</h3>
                        <p>Add some products to get started</p>
                        <Link to="/products" className="btn-primary-custom mt-3">
                            <i className="bi bi-grid me-2"></i>Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="row g-4">
                        {/* Cart Items */}
                        <div className="col-lg-8">
                            {items.map(item => (
                                <div key={item.id} className="cart-item">
                                    <div className="d-flex align-items-center gap-3">
                                        <div style={{
                                            width: '70px', height: '70px', borderRadius: '10px',
                                            background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '2rem', flexShrink: 0
                                        }}>
                                            {item.product.image
                                                ? <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
                                                : '📦'
                                            }
                                        </div>
                                        <div className="flex-grow-1">
                                            <Link to={`/products/${item.product.id}`} style={{ color: 'var(--text-primary)', fontWeight: '600', textDecoration: 'none', fontSize: '1rem' }}>
                                                {item.product.name}
                                            </Link>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '0.2rem 0 0' }}>
                                                ${parseFloat(item.product.price).toFixed(2)} each
                                            </p>
                                        </div>
                                        <div className="quantity-control">
                                            <button className="qty-btn" onClick={() => updateItem(item.id, item.quantity - 1)}>−</button>
                                            <span className="qty-display">{item.quantity}</span>
                                            <button className="qty-btn" onClick={() => updateItem(item.id, item.quantity + 1)}>+</button>
                                        </div>
                                        <div style={{ minWidth: '80px', textAlign: 'right' }}>
                                            <div className="product-price" style={{ fontSize: '1.1rem' }}>${parseFloat(item.subtotal).toFixed(2)}</div>
                                        </div>
                                        <button className="btn-danger-custom" style={{ padding: '0.4rem 0.7rem' }} onClick={() => removeItem(item.id)}>
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <button className="btn-outline-custom mt-2" onClick={clearCart}>
                                <i className="bi bi-trash3 me-1"></i>Clear Cart
                            </button>
                        </div>

                        {/* Order Summary */}
                        <div className="col-lg-4">
                            <div className="order-summary-card">
                                <h4 style={{ color: 'var(--text-primary)', fontWeight: '700', marginBottom: '1.5rem' }}>
                                    <i className="bi bi-receipt me-2"></i>Order Summary
                                </h4>
                                <div className="d-flex justify-content-between mb-2" style={{ color: 'var(--text-secondary)' }}>
                                    <span>Subtotal ({cart.total_items} items)</span>
                                    <span>${parseFloat(cart.total_price).toFixed(2)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2" style={{ color: 'var(--text-secondary)' }}>
                                    <span>Shipping</span>
                                    <span style={{ color: 'var(--accent)' }}>Free</span>
                                </div>
                                <hr className="divider" />
                                <div className="d-flex justify-content-between mb-4">
                                    <span style={{ fontWeight: '700', color: 'var(--text-primary)', fontSize: '1.1rem' }}>Total</span>
                                    <span className="product-price" style={{ fontSize: '1.3rem' }}>${parseFloat(cart.total_price).toFixed(2)}</span>
                                </div>
                                <button
                                    id="checkout-btn"
                                    className="btn-primary-custom w-100 justify-content-center"
                                    style={{ padding: '0.9rem' }}
                                    onClick={() => navigate('/checkout')}
                                >
                                    <i className="bi bi-credit-card me-2"></i>Proceed to Checkout
                                </button>
                                <Link to="/products" className="btn-outline-custom w-100 justify-content-center mt-2" style={{ padding: '0.7rem' }}>
                                    <i className="bi bi-arrow-left me-2"></i>Continue Shopping
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
