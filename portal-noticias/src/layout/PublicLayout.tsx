import { Link, Outlet } from 'react-router';
import Header from './Header';
import styles from './PublicLayout.module.css';

const PublicLayout = () => {
  return (
    <>
      <Header />
      <nav className={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/noticias">Notícias</Link>
        <Link to="/categorias">Categorias</Link>
        <Link to="/busca">Buscar</Link>
        <Link to="/login">Entrar</Link>
      </nav>
      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  );
};

export default PublicLayout;
