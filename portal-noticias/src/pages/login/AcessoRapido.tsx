import './acessoRapido.css';

export default function AcessoRapido() {
  const handleClick = (path: string) => {
    window.location.href = path;
  };

  return (
    <div className="ar-container">
      <h2>Acesso Rápido</h2>
      <div className="ar-list">
        <div className="ar-item" onClick={() => handleClick('/reader')}>Entrar como Leitor</div>
        <div className="ar-item" onClick={() => handleClick('/author')}>Entrar como Autor</div>
        <div className="ar-item" onClick={() => handleClick('/editor')}>Entrar como Editor</div>
        <div className="ar-item" onClick={() => handleClick('/admin')}>Entrar como Admin</div>
      </div>
    </div>
  );
}