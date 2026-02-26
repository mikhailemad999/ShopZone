import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { productsAPI, categoriesAPI } from '../api'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import Spinner from '../components/Spinner'

const CATEGORY_ICONS = {
    'Electronics': '💻', 'Clothing': '👗', 'Books': '📚',
    'Home & Garden': '🏡', 'Sports': '⚽', 'default': '📦'
}

export default function ProductsPage() {
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('')
    const [ordering, setOrdering] = useState('-created_at')
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [addingId, setAddingId] = useState(null)
    const [toast, setToast] = useState('')
    const { addToCart } = useCart()
    const { isAuthenticated, isAdmin } = useAuth()

    const fetchProducts = useCallback(async () => {
        setLoading(true)
        try {
            const params = { page, search, ordering }
            if (category) params.category = category
            const res = await productsAPI.list(params)
            setProducts(res.data.results || res.data)
            const count = res.data.count || 0
            setTotalPages(Math.ceil(count / 12) || 1)
        } catch { setProducts([]) }
        finally { setLoading(false) }
    }, [page, search, category, ordering])

    useEffect(() => { fetchProducts() }, [fetchProducts])
    useEffect(() => { setPage(1) }, [search, category, ordering])

    useEffect(() => {
        categoriesAPI.list().then(r => setCategories(r.data.results || r.data)).catch(() => { })
    }, [])

    const handleAddToCart = async (product) => {
        if (!isAuthenticated) { setToast('Please login to add items to cart'); setTimeout(() => setToast(''), 3000); return }
        setAddingId(product.id)
        try {
            await addToCart(product.id, 1)
            setToast(`"${product.name}" added to cart!`)
            setTimeout(() => setToast(''), 3000)
        } catch (err) {
            setToast(err.response?.data?.error || 'Failed to add to cart')
            setTimeout(() => setToast(''), 3000)
        } finally { setAddingId(null) }
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--dark)' }}>
            {/* Hero Banner */}
            <div className="hero-section" style={{ padding: '3rem 0' }}>
                <div className="container">
                    <h1 className="hero-title" style={{ fontSize: '2.5rem' }}>
                        Discover <span className="hero-gradient-text">Amazing</span> Products
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                        Browse our curated collection of premium products
                    </p>
                </div>
            </div>

            <div className="container py-4">
                {/* Toast */}
                {toast && (
                    <div className="alert-custom alert-success-custom mb-3 fade-in-up">
                        <i className="bi bi-check-circle me-2"></i>{toast}
                    </div>
                )}

                {/* Filters */}
                <div className="row g-3 mb-4">
                    <div className="col-md-5">
                        <div style={{ position: 'relative' }}>
                            <i className="bi bi-search" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}></i>
                            <input
                                id="product-search"
                                type="text"
                                className="search-bar"
                                placeholder="Search products..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                style={{ paddingLeft: '2.5rem' }}
                            />
                        </div>
                    </div>
                    <div className="col-md-3">
                        <select id="category-filter" className="filter-select w-100" value={category} onChange={e => setCategory(e.target.value)}>
                            <option value="">All Categories</option>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                    <div className="col-md-3">
                        <select id="sort-filter" className="filter-select w-100" value={ordering} onChange={e => setOrdering(e.target.value)}>
                            <option value="-created_at">Newest First</option>
                            <option value="created_at">Oldest First</option>
                            <option value="price">Price: Low to High</option>
                            <option value="-price">Price: High to Low</option>
                            <option value="name">Name A-Z</option>
                        </select>
                    </div>
                    {isAdmin && (
                        <div className="col-md-1">
                            <Link to="/admin/products" className="btn-primary-custom w-100 justify-content-center" style={{ padding: '0.75rem' }}>
                                <i className="bi bi-plus-lg"></i>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Products Grid */}
                {loading ? <Spinner /> : products.length === 0 ? (
                    <div className="empty-state">
                        <i className="bi bi-search d-block"></i>
                        <h3>No products found</h3>
                        <p>Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <div className="row g-4">
                        {products.map((product, i) => (
                            <div key={product.id} className={`col-xl-3 col-lg-4 col-md-6 fade-in-up fade-in-up-delay-${(i % 3) + 1}`}>
                                <div className="card-custom h-100 d-flex flex-column">
                                    <Link to={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                                        {product.image ? (
                                            <img src={product.image} alt={product.name} className="product-card-img" />
                                        ) : (
                                            <div className="product-card-img-placeholder">
                                                {CATEGORY_ICONS[product.category_name] || CATEGORY_ICONS.default}
                                            </div>
                                        )}
                                    </Link>
                                    <div className="card-body-custom d-flex flex-column flex-grow-1">
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <span className="product-category-badge">{product.category_name || 'Uncategorized'}</span>
                                            <span className={`stock-badge ${product.in_stock ? 'in-stock' : 'out-of-stock'}`}>
                                                {product.in_stock ? 'In Stock' : 'Out of Stock'}
                                            </span>
                                        </div>
                                        <Link to={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                                            <h5 style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '0.5rem', fontSize: '1rem' }}>
                                                {product.name}
                                            </h5>
                                        </Link>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', flexGrow: 1, marginBottom: '1rem' }}>
                                            {product.description?.substring(0, 80)}...
                                        </p>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span className="product-price">${parseFloat(product.price).toFixed(2)}</span>
                                            {!isAdmin && (
                                                <button
                                                    id={`add-to-cart-${product.id}`}
                                                    className="btn-primary-custom"
                                                    style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}
                                                    onClick={() => handleAddToCart(product)}
                                                    disabled={!product.in_stock || addingId === product.id}
                                                >
                                                    {addingId === product.id
                                                        ? <span className="spinner-border spinner-border-sm"></span>
                                                        : <><i className="bi bi-cart-plus"></i> Add</>
                                                    }
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="pagination-custom">
                        <button className="page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
                            <i className="bi bi-chevron-left"></i>
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                            <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
                        ))}
                        <button className="page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                            <i className="bi bi-chevron-right"></i>
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
