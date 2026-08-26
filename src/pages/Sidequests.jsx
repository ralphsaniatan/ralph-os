export default function Sidequests() {
  const quests = [
    { title: 'Terminal Theme', desc: 'A retro terminal theme for VS Code.', status: 'COMPLETED' },
    { title: 'Crypto Bot', desc: 'Automated trading script in Python.', status: 'ONGOING' },
    { title: 'Personal Blog', desc: 'Minimalist blogging engine.', status: 'PAUSED' }
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--spacing-lg)', marginBottom: 'var(--spacing-lg)' }}>
        <div>
          <p className="text-sm text-light mono" style={{ marginBottom: 'var(--spacing-lg)' }}>LAB</p>
          <h1 className="text-xl" style={{ margin: 0 }}>Sidequests.</h1>
        </div>
        <p className="text-sm mono text-light">03</p>
      </div>

      <div className="card-grid">
        {quests.map((q, i) => (
          <div key={i} style={{ border: '1px solid var(--border-color)', padding: 'var(--spacing-lg)', position: 'relative' }}>
            <p className="text-sm mono text-light" style={{ position: 'absolute', top: '10px', right: '10px' }}>0{i + 1}</p>
            <h3 style={{ margin: '0 0 10px 0' }}>{q.title}</h3>
            <p style={{ margin: '0 0 20px 0', color: 'var(--text-light)', fontSize: '0.9rem' }}>{q.desc}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '6px', height: '6px', backgroundColor: q.status === 'COMPLETED' ? 'var(--text-color)' : q.status === 'ONGOING' ? 'var(--accent-color)' : 'var(--border-color)' }}></span>
              <span className="text-sm mono">{q.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
