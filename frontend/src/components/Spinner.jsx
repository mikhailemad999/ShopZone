export default function Spinner({ text = 'Loading...' }) {
    return (
        <div className="spinner-custom flex-column gap-3" style={{ minHeight: '40vh' }}>
            <div className="spinner-ring"></div>
            <p style={{ color: 'var(--text-muted)' }}>{text}</p>
        </div>
    )
}
