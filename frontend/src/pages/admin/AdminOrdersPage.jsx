import { useState, useEffect } from 'react'
import { ordersAPI } from '../../api'
import Spinner from '../../components/Spinner'

const STATUS_OPTIONS = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState('')
    const [toast, setToast] = useState('')
    const [expanded, setExpanded] = useState(null)

    const fetchOrders = async () => {
        setLoading(true)
        try {
            const res = await ordersAPI.list()
            setOrders(res.data.results || res.data)
        } finally { setLoading(false) }
    }

    useEffect(() => { fetchOrders() }, [])

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await ordersAPI.updateStatus(orderId, newStatus)
            setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
            setToast(`Order #${orderId} status updated to ${newStatus}`)
            setTimeout(() => setToast(''), 3000)
        } catch { setToast('Failed to update status') }
    }

    const filtered = filter ? orders.filter(o => o.status === filter) : orders

    if (loading) return <Spinner />

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="section-title mb-1">Orders</h1>
                    <p className="section-subtitle">{orders.length} total orders</p>
                </div>
                <select className="filter-select" value={filter} onChange={e => setFilter(e.target.value)} style={{ width: 'auto' }}>
                    <option value="">All Statuses</option>
                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                </select>
            </div>

            {toast && <div className="alert-custom alert-success-custom mb-3"><i className="bi bi-check-circle me-2"></i>{toast}</div>}

            {filtered.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-receipt d-block"></i>
                    <h3>No orders found</h3>
                </div>
            ) : (
                <div className="table-custom">
                    <table>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(order => (
                                <>
                                    <tr key={order.id}>
                                        <td><span style={{ color: 'var(--primary-light)', fontWeight: '700' }}>#{order.id}</span></td>
                                        <td>
                                            <div style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{order.user_username}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{order.shipping_address}</div>
                                        </td>
                                        <td><span style={{ color: 'var(--text-secondary)' }}>{order.items?.length || 0} items</span></td>
                                        <td><span style={{ color: 'var(--primary-light)', fontWeight: '700' }}>${parseFloat(order.total_price).toFixed(2)}</span></td>
                                        <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{new Date(order.created_at).toLocaleDateString()}</td>
                                        <td>
                                            <select
                                                className="filter-select"
                                                value={order.status}
                                                onChange={e => handleStatusChange(order.id, e.target.value)}
                                                style={{ padding: '0.3rem 0.6rem', fontSize: '0.85rem', width: 'auto' }}
                                            >
                                                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </td>
                                        <td>
                                            <button
                                                className="btn-outline-custom"
                                                style={{ padding: '0.3rem 0.7rem', fontSize: '0.85rem' }}
                                                onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                                            >
                                                <i className={`bi bi-chevron-${expanded === order.id ? 'up' : 'down'}`}></i>
                                            </button>
                                        </td>
                                    </tr>
                                    {expanded === order.id && (
                                        <tr key={`${order.id}-detail`}>
                                            <td colSpan={7} style={{ background: 'rgba(108,99,255,0.05)', padding: '1rem 1.25rem' }}>
                                                <div className="d-flex flex-wrap gap-2">
                                                    {(order.items || []).map(item => (
                                                        <div key={item.id} style={{
                                                            background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
                                                            borderRadius: '8px', padding: '0.5rem 1rem', fontSize: '0.85rem'
                                                        }}>
                                                            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{item.product_name}</span>
                                                            <span style={{ color: 'var(--text-muted)' }}> × {item.quantity}</span>
                                                            <span style={{ color: 'var(--primary-light)', marginLeft: '0.5rem' }}>${parseFloat(item.subtotal).toFixed(2)}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}
