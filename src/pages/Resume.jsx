export default function Resume() {
  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--spacing-lg)', marginBottom: 'var(--spacing-lg)' }}>
        <div>
          <p className="text-sm text-light mono" style={{ marginBottom: 'var(--spacing-lg)' }}>DOCUMENT</p>
          <h1 className="text-xl" style={{ margin: 0 }}>Resume.</h1>
        </div>
        <p className="text-sm mono text-light">04</p>
      </div>

      <div style={{ padding: 'var(--spacing-xl)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', textAlign: 'center' }}>
        <p className="text-sm mono" style={{ marginBottom: 'var(--spacing-md)' }}>PDF VERSION AVAILABLE</p>
        <p style={{ maxWidth: '300px', color: 'var(--text-light)', marginBottom: 'var(--spacing-lg)' }}>
          Download the full version of my resume for a detailed view of my experience and education.
        </p>
        <button style={{ 
          background: 'none', 
          border: '1px solid var(--text-color)', 
          color: 'var(--text-color)', 
          padding: '10px 20px', 
          fontFamily: 'var(--font-mono)', 
          textTransform: 'uppercase', 
          fontSize: '0.8rem', 
          cursor: 'pointer',
          letterSpacing: '0.05em',
          transition: 'all 0.2s'
        }}
        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--text-color)'; e.currentTarget.style.color = 'var(--bg-color)'; }}
        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-color)'; }}
        >
          Download PDF ↓
        </button>
      </div>
    </div>
  );
}
