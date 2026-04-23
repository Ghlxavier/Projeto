import { Outlet } from 'react-router';
import Header from './Header';

const AdminLayout = () => {
  return (
    <>
      <Header />
      <div style={{ display: 'flex' }}>
        <aside style={{ 
          width: '220px', 
          padding: '1rem', 
          background: '#f1f1f1', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '1rem' 
        }}>
          <a href="/admin">Dashboard</a>
          <a href="/admin/users">Usuários</a>
          <a href="/admin/roles">Funções</a>
          <a href="/admin/articles">Artigos</a>
          <a href="/admin/reports">Relatórios</a>
          <a href="/admin/approvals">Aprovações</a>
          <a href="/admin/logs">Logs do Sistema</a>
          <a href="/admin/settings">Configurações</a>
        </aside>

        <main style={{ flex: 1, padding: '1rem' }}>
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default AdminLayout;
