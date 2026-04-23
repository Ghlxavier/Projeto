import { Link, Outlet } from 'react-router';
import styles from './AuthorLayout.module.css';

export default function AuthorLayout() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <Link to="/autor/dashboard">Dashboard</Link>
        <Link to="/autor/meus-artigos">Meus Artigos</Link>
        <Link to="/autor/novo-artigo">Novo Artigo</Link>
        <Link to="/autor/pendentes">Pendentes</Link>
        <Link to="/autor/comentarios">Comentários</Link>
        <Link to="/autor/analiticas">Analíticas</Link>
        <Link to="/autor/publicacoes">Publicações</Link>
        <Link to="/autor/perfil">Perfil</Link>
        <Link to="/autor/configuracoes">Configurações</Link>
      </nav>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}