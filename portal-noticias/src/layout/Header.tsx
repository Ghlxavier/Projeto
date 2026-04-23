export default function Header() {
  return (
    <div style={{ padding: '1rem 2rem', backgroundColor: '#f8f9fa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1 style={{ margin: 0 }}>Portal Notícias</h1>
      <nav style={{ display: 'flex', gap: '1.5rem' }}>
        <a href="/">Home</a>
        <a href="/categorias">Categorias</a>
        <a href="/contato">Contato</a>
        <a href="/login">Login</a>
      </nav>
    </div>
  );
}