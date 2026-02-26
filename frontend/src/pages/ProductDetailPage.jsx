import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { productsAPI } from '../api'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import Spinner from '../components/Spinner'

const CATEGORY_ICONS = {
    'Electronics': '💻', 'Clothing': '👗', 'Books': '📚',
    'Home & Garden': '🏡', 'Sports': '⚽', 'default': '📦'
}

export default function ProductDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [quantity, setQuantity] = useState(1)
    const [adding, setAdding] = useState(false)
    const [toast, setToast] = useState({ msg: '', type: '' })
    const { addToCart } = useCart()
    const { isAuthenticated, isAdmin } = useAuth()

    useEffect(() => {
        productsAPI.detail(id)
            .then(r => setProduct(r.data))
            .catch(() => navigate('/products'))
            .finally(() => setLoading(false))
    }, [id])

    const handleAddToCart = async () => {
        if (!isAuthenticated) { setToast({ msg: 'Please login first', type: 'error' }); return }
        setAdding(true)
        try {
            await addToCart(product.id, quantity)
            setToast({ msg: 'Added to cart!', type: 'success' })
        } catch (err) {
            setToast({ msg: err.response?.data?.error || 'Failed', type: 'error' })
        } finally {
            setAdding(false)
            setTimeout(() => setToast({ msg: '', type: '' }), 3000)
        }
    }

    if (loading) return <Spinner />
    if (!product) return null

    return (
        <div style={{ minHeight: '100vh', background: 'var(--dark)', padding: '3rem 0' }}>
            <div className="container">
                <button onClick={() => navigate(-1)} className="btn-outline-custom mb-4">
                    <i className="bi bi-arrow-left"></i> Back
                </button>

                {toast.msg && (
                    <div className={`alert-custom ${toast.type === 'success' ? 'alert-success-custom' : 'alert-error-custom'} mb-3`}>
                        {toast.msg}
                    </div>
                )}

                <div className="row g-5">
                    {/* Image */}
                    <div className="col-md-5">
                        <div className="card-custom" style={{ overflow: 'hidden' }}>
                            {product.image ? (
                                <img src={product.image} alt={product.name} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
                            ) : (
                                <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8rem', background: 'linear-gradient(135deg, #1a1a2e, #16213e)' }}>
                                    {CATEGORY_ICONS[product.category_name] || CATEGORY_ICONS.default}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Details */}
                    <div className="col-md-7">
                        <span className="product-category-badge mb-3 d-inline-block">{product.category_name}</span>
                        <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '1rem' }}>{product.name}</h1>
                        <div className="product-price" style={{ fontSize: '2rem', marginBottom: '1rem' }}>${parseFloat(product.price).toFixed(2)}</div>

                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '1.5rem' }}>{product.description}</p>

                        <div className="d-flex gap-3 mb-4">
                            <span className={`stock-badge ${product.in_stock ? 'in-stock' : 'out-of-stock'}`} style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
                                <i className={`bi ${product.in_stock ? 'bi-check-circle' : 'bi-x-circle'} me-1`}></i>
                                {product.in_stock ? `In Stock (${product.stock})` : 'Out of Stock'}
                            </span>
                        </div>

                        {!isAdmin && product.in_stock && (
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <div className="quantity-control">
                                    <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                                    <span className="qty-display">{quantity}</span>
                                    <button className="qty-btn" onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}>+</button>
                                </div>
                                <button
                                    id="add-to-cart-detail"
                                    className="btn-primary-custom"
                                    style={{ padding: '0.7rem 2rem' }}
                                    onClick={handleAddToCart}
                                    disabled={adding}
                                >
                                    {adding ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-cart-plus me-2"></i>}
                                    Add to Cart
                                </button>
                            </div>
                        )}

                        <hr className="divider" />
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                            <p><i className="bi bi-tag me-2"></i>SKU: PRD-{product.id.toString().padStart(4, '0')}</p>
                            <p><i className="bi bi-calendar me-2"></i>Added: {new Date(product.created_at).toLocaleDateString()}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
