import { useState, useEffect } from 'react'
import { analyticsAPI } from '../../api'
import { Bar, Line, Doughnut } from 'react-chartjs-2'
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement,
    LineElement, PointElement, ArcElement, Title, Tooltip, Legend
} from 'chart.js'
import Spinner from '../../components/Spinner'

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend)

const chartOptions = {
    responsive: true,
    plugins: {
        legend: { labels: { color: '#9999bb' } },
        tooltip: { backgroundColor: '#1a1a2e', titleColor: '#e8e8f0', bodyColor: '#9999bb' }
    },
    scales: {
        x: { ticks: { color: '#6666aa' }, grid: { color: 'rgba(42,42,74,0.5)' } },
        y: { ticks: { color: '#6666aa' }, grid: { color: 'rgba(42,42,74,0.5)' } }
    }
}

export default function DashboardPage() {
    const [summary, setSummary] = useState(null)
    const [chartData, setChartData] = useState([])
    const [topProducts, setTopProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [period, setPeriod] = useState('monthly')

    useEffect(() => {
        Promise.all([
            analyticsAPI.summary(),
            analyticsAPI.chart(period),
            analyticsAPI.topProducts(),
        ]).then(([s, c, t]) => {
            setSummary(s.data)
            setChartData(c.data)
            setTopProducts(t.data)
        }).finally(() => setLoading(false))
    }, [period])

    if (loading) return <Spinner />

    const revenueChart = {
        labels: chartData.map(d => d.period),
        datasets: [{
            label: 'Revenue ($)',
            data: chartData.map(d => d.revenue),
            backgroundColor: 'rgba(108,99,255,0.3)',
            borderColor: '#6c63ff',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
        }]
    }

    const ordersChart = {
        labels: chartData.map(d => d.period),
        datasets: [{
            label: 'Orders',
            data: chartData.map(d => d.orders),
            backgroundColor: 'rgba(255,101,132,0.3)',
            borderColor: '#ff6584',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
        }]
    }

    const orderStatusChart = {
        labels: ['Pending', 'Delivered', 'Cancelled'],
        datasets: [{
            data: [
                summary?.orders?.pending || 0,
                summary?.orders?.delivered || 0,
                summary?.orders?.cancelled || 0,
            ],
            backgroundColor: ['rgba(255,193,7,0.7)', 'rgba(67,233,123,0.7)', 'rgba(255,71,87,0.7)'],
            borderColor: ['#ffc107', '#43e97b', '#ff4757'],
            borderWidth: 2,
        }]
    }

    const stats = [
        { label: 'Total Revenue', value: `$${(summary?.revenue?.total || 0).toLocaleString()}`, icon: 'bi-currency-dollar', sub: `$${(summary?.revenue?.monthly || 0).toFixed(0)} this month` },
        { label: 'Total Orders', value: summary?.orders?.total || 0, icon: 'bi-receipt', sub: `${summary?.orders?.pending || 0} pending` },
        { label: 'Products', value: summary?.products?.total || 0, icon: 'bi-box-seam', sub: `${summary?.products?.low_stock || 0} low stock` },
        { label: 'Weekly Revenue', value: `$${(summary?.revenue?.weekly || 0).toFixed(0)}`, icon: 'bi-graph-up-arrow', sub: 'Last 7 days' },
    ]

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="section-title mb-1">Dashboard</h1>
                    <p className="section-subtitle">Sales overview and analytics</p>
                </div>
                <select
                    id="period-select"
                    className="filter-select"
                    value={period}
                    onChange={e => setPeriod(e.target.value)}
                    style={{ width: 'auto' }}
                >
                    <option value="daily">Daily (30 days)</option>
                    <option value="monthly">Monthly (12 months)</option>
                </select>
            </div>

            {/* Stat Cards */}
            <div className="row g-3 mb-4">
                {stats.map((s, i) => (
                    <div key={i} className="col-md-6 col-xl-3">
                        <div className="stat-card">
                            <i className={`bi ${s.icon} stat-icon`}></i>
                            <div className="stat-value">{s.value}</div>
                            <div className="stat-label">{s.label}</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.3rem' }}>{s.sub}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="row g-4 mb-4">
                <div className="col-lg-8">
                    <div className="card-custom" style={{ padding: '1.5rem' }}>
                        <h5 style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '1rem' }}>Revenue Over Time</h5>
                        <Line data={revenueChart} options={chartOptions} />
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card-custom" style={{ padding: '1.5rem' }}>
                        <h5 style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '1rem' }}>Order Status</h5>
                        <Doughnut data={orderStatusChart} options={{ ...chartOptions, scales: undefined }} />
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="row g-4">
                <div className="col-lg-7">
                    <div className="card-custom" style={{ padding: '1.5rem' }}>
                        <h5 style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '1rem' }}>Orders Over Time</h5>
                        <Bar data={ordersChart} options={chartOptions} />
                    </div>
                </div>
                <div className="col-lg-5">
                    <div className="card-custom" style={{ padding: '1.5rem' }}>
                        <h5 style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '1rem' }}>
                            <i className="bi bi-trophy me-2" style={{ color: '#ffc107' }}></i>Top Products
                        </h5>
                        {topProducts.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)' }}>No sales data yet</p>
                        ) : (
                            <div className="d-flex flex-column gap-2">
                                {topProducts.slice(0, 6).map((p, i) => (
                                    <div key={i} className="d-flex justify-content-between align-items-center p-2" style={{ borderRadius: '8px', background: 'rgba(108,99,255,0.05)' }}>
                                        <div className="d-flex align-items-center gap-2">
                                            <span style={{ color: 'var(--primary-light)', fontWeight: '700', minWidth: '20px' }}>#{i + 1}</span>
                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{p.product_name}</span>
                                        </div>
                                        <div className="text-end">
                                            <div style={{ color: 'var(--text-primary)', fontWeight: '600', fontSize: '0.85rem' }}>{p.total_sold} sold</div>
                                            <div style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>${p.total_revenue?.toFixed(2)}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
