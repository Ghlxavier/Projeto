import { Outlet } from 'react-router';
import Header from './Header';

const EditorLayout = () => {
  return (
    <>
      <Header />
      <div style={{ display: 'flex' }}>
        <aside style={{ width: '220px', padding: '1rem', background: '#f1f1f1', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <a href="/editor">Dashboard</a>
          <a href="/editor/review">Revisar Conteúdos</a>
          <a href="/editor/pending">Pendentes</a>
          <a href="/editor/approved">Aprovados</a>
          <a href="/editor/rejected">Rejeitados</a>
          <a href="/editor/analytics">Analytics</a>
          <a href="/editor/profile">Perfil</a>
          <a href="/editor/settings">Configurações</a>
        </aside>

        <main style={{ flex: 1, padding: '1rem' }}>
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default EditorLayout;
