import { useState, useEffect } from 'react'
import { productsAPI, categoriesAPI } from '../../api'
import Spinner from '../../components/Spinner'

const EMPTY_FORM = { name: '', description: '', price: '', stock: '', category: '', is_active: true }

export default function AdminProductsPage() {
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [editProduct, setEditProduct] = useState(null)
    const [form, setForm] = useState(EMPTY_FORM)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [toast, setToast] = useState('')
    const [search, setSearch] = useState('')

    const fetchAll = async () => {
        setLoading(true)
        try {
            const [p, c] = await Promise.all([
                productsAPI.list({ search, page_size: 100 }),
                categoriesAPI.list()
            ])
            setProducts(p.data.results || p.data)
            setCategories(c.data.results || c.data)
        } finally { setLoading(false) }
    }

    useEffect(() => { fetchAll() }, [search])

    const openCreate = () => { setEditProduct(null); setForm(EMPTY_FORM); setError(''); setShowModal(true) }
    const openEdit = (p) => {
        setEditProduct(p)
        setForm({ name: p.name, description: p.description, price: p.price, stock: p.stock, category: p.category || '', is_active: p.is_active })
        setError('')
        setShowModal(true)
    }

    const handleSave = async (e) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        try {
            const fd = new FormData()
            Object.entries(form).forEach(([k, v]) => fd.append(k, v))
            if (editProduct) {
                await productsAPI.update(editProduct.id, fd)
                setToast('Product updated!')
            } else {
                await productsAPI.create(fd)
                setToast('Product created!')
            }
            setShowModal(false)
            fetchAll()
        } catch (err) {
            setError(JSON.stringify(err.response?.data || 'Save failed'))
        } finally {
            setSaving(false)
            setTimeout(() => setToast(''), 3000)
        }
    }

    const handleDelete = async (id, name) => {
        if (!confirm(`Delete "${name}"?`)) return
        try {
            await productsAPI.delete(id)
            setToast('Product deleted.')
            fetchAll()
        } catch { setToast('Delete failed.') }
        setTimeout(() => setToast(''), 3000)
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="section-title mb-1">Products</h1>
                    <p className="section-subtitle">Manage your product catalog</p>
                </div>
                <button id="add-product-btn" className="btn-primary-custom" onClick={openCreate}>
                    <i className="bi bi-plus-lg"></i> Add Product
                </button>
            </div>

            {toast && <div className="alert-custom alert-success-custom mb-3"><i className="bi bi-check-circle me-2"></i>{toast}</div>}

            {/* Search */}
            <div className="mb-4" style={{ maxWidth: '400px' }}>
                <input
                    type="text"
                    className="search-bar"
                    placeholder="Search products..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            {loading ? <Spinner /> : (
                <div className="table-custom">
                    <table>
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(p => (
                                <tr key={p.id}>
                                    <td>
                                        <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{p.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.description?.substring(0, 50)}...</div>
                                    </td>
                                    <td><span className="product-category-badge">{p.category_name || '—'}</span></td>
                                    <td><span style={{ color: 'var(--primary-light)', fontWeight: '600' }}>${parseFloat(p.price).toFixed(2)}</span></td>
                                    <td>
                                        <span className={`stock-badge ${p.stock > 5 ? 'in-stock' : p.stock > 0 ? '' : 'out-of-stock'}`}
                                            style={p.stock > 0 && p.stock <= 5 ? { background: 'rgba(255,193,7,0.2)', color: '#ffc107' } : {}}>
                                            {p.stock}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${p.is_active ? 'status-delivered' : 'status-cancelled'}`}>
                                            {p.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="d-flex gap-2">
                                            <button className="btn-outline-custom" style={{ padding: '0.3rem 0.7rem', fontSize: '0.85rem' }} onClick={() => openEdit(p)}>
                                                <i className="bi bi-pencil"></i>
                                            </button>
                                            <button className="btn-danger-custom" style={{ padding: '0.3rem 0.7rem', fontSize: '0.85rem' }} onClick={() => handleDelete(p.id, p.name)}>
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <div className="modal-custom" style={{ width: '100%', maxWidth: '560px', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 style={{ color: 'var(--text-primary)', fontWeight: '700', margin: 0 }}>
                                {editProduct ? 'Edit Product' : 'Add New Product'}
                            </h4>
                            <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
                        </div>
                        {error && <div className="alert-custom alert-error-custom mb-3">{error}</div>}
                        <form onSubmit={handleSave}>
                            <div className="mb-3">
                                <label className="form-label-custom">Product Name *</label>
                                <input id="product-name" type="text" className="form-control-custom" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label-custom">Description *</label>
                                <textarea className="form-control-custom" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required style={{ resize: 'vertical' }} />
                            </div>
                            <div className="row g-3 mb-3">
                                <div className="col-6">
                                    <label className="form-label-custom">Price ($) *</label>
                                    <input id="product-price" type="number" step="0.01" min="0" className="form-control-custom" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
                                </div>
                                <div className="col-6">
                                    <label className="form-label-custom">Stock *</label>
                                    <input id="product-stock" type="number" min="0" className="form-control-custom" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label-custom">Category</label>
                                <select className="filter-select w-100" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                                    <option value="">No Category</option>
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div className="mb-4 d-flex align-items-center gap-2">
                                <input type="checkbox" id="is-active" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }} />
                                <label htmlFor="is-active" className="form-label-custom" style={{ margin: 0 }}>Active (visible in store)</label>
                            </div>
                            <div className="d-flex gap-3">
                                <button type="submit" id="save-product-btn" className="btn-primary-custom flex-grow-1 justify-content-center" disabled={saving}>
                                    {saving ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-check-lg me-2"></i>}
                                    {editProduct ? 'Update Product' : 'Create Product'}
                                </button>
                                <button type="button" className="btn-outline-custom" onClick={() => setShowModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
