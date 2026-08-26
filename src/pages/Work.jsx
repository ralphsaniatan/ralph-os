export default function Work() {
  const experiences = [
    { id: '01', role: 'Senior Developer', company: 'Tech Corp', year: '2023 - PRESENT', desc: 'Leading frontend architecture and building scalable user interfaces.' },
    { id: '02', role: 'Frontend Engineer', company: 'Startup Inc', year: '2021 - 2023', desc: 'Developed core features for the main web application using React.' },
    { id: '03', role: 'Web Designer', company: 'Agency', year: '2019 - 2021', desc: 'Designed and built marketing sites for various clients.' }
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--spacing-lg)', marginBottom: 'var(--spacing-lg)' }}>
        <div>
          <p className="text-sm text-light mono" style={{ marginBottom: 'var(--spacing-lg)' }}>PORTFOLIO</p>
          <h1 className="text-xl" style={{ margin: 0 }}>Work.</h1>
        </div>
        <p className="text-sm mono text-light">02</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
        {experiences.map((exp) => (
          <div key={exp.id} style={{ display: 'grid', gridTemplateColumns: '50px 1fr 150px', gap: 'var(--spacing-md)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--spacing-md)' }}>
            <p className="text-sm mono text-light">{exp.id}</p>
            <div>
              <h3 style={{ margin: '0 0 5px 0' }}>{exp.role}</h3>
              <p className="text-sm mono" style={{ margin: '0 0 10px 0' }}>{exp.company}</p>
              <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.9rem' }}>{exp.desc}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p className="text-sm mono text-light">{exp.year}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
