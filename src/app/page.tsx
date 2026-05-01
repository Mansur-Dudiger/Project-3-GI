export default function Home() {
  return (
    <main className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--glass-bg)', backdropFilter: 'var(--glass-blur)', border: '1px solid var(--border-color)', borderRadius: '24px' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.03em' }}>
          THE CODE OF <span style={{ color: 'var(--accent-primary)' }}>HONOR</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Premium BJJ Kimonos. Forged for the elite.
        </p>
        <button style={{ background: 'var(--accent-primary)', color: '#fff', border: 'none', padding: '1rem 2.5rem', fontSize: '1.1rem', fontWeight: 600, borderRadius: '4px', cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Explore Collection
        </button>
      </div>
    </main>
  );
}
