import { Outlet } from 'react-router';
import Header from './Header';

const ReaderLayout = () => {
  return (
    <>
      <Header />
      <div style={{ display: 'flex' }}>
        <aside style={{ width: '220px', padding: '1rem', background: '#f1f1f1', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <a href="/reader">Dashboard</a>
          <a href="/reader/readings">Minhas Leituras</a>
          <a href="/reader/favorites">Favoritos</a>
          <a href="/reader/saved">Salvos</a>
          <a href="/reader/comments">Comentários</a>
          <a href="/reader/my-comments">Meus Comentários</a>
          <a href="/reader/profile">Perfil</a>
          <a href="/reader/settings">Configurações</a>
          <a href="/reader/subscriptions">Assinaturas</a>
          <a href="/reader/newsletter">Newsletter</a>
          <a href="/reader/history">Histórico de Leitura</a>
        </aside>
        <main style={{ flex: 1, padding: '1rem' }}>
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default ReaderLayout;
