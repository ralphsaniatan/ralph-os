export default function About() {
  return (
    <div className="animate-fade-in mono-secondary" style={{ fontSize: '14px', lineHeight: '1.6' }}>
      <div style={{ marginBottom: '80px' }}>
        <p style={{ margin: 0 }}>Multi-disciplinary</p>
        <p style={{ margin: 0 }}>designer / builder</p>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h2 className="mono" style={{ fontSize: '14px', margin: '0 0 20px 0', textTransform: 'uppercase' }}>SIDE QUESTS</h2>
        <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0 0 40px 0', width: '300px' }} />
        
        <div>
          <h3 className="mono" style={{ fontSize: '14px', margin: '0 0 5px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>BATTSTAT</h3>
          <p style={{ margin: 0 }}>Wireless device battery</p>
          <p style={{ margin: 0 }}>tracker for windows</p>
        </div>
      </div>
    </div>
  );
}
