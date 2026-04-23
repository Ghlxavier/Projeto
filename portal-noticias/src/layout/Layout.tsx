import { Outlet, Link } from 'react-router';
import styles from './Layout.module.css';

export const Layout = () => (
  <div className={styles.layout}>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/login">Login</Link>
    </nav>
    <main>
      <Outlet />
    </main>
  </div>
);
