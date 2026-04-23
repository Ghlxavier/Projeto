import type { Usuario } from '../types';

export const USUARIOS: Usuario[] = [
  { id: 1, nome: 'João Silva', email: 'joao.silva@email.com', perfil: 'LEITOR', cidadeId: 1, ativo: true, criadoEm: '2023-10-01T00:00:00Z' },
  { id: 2, nome: 'Maria Oliveira', email: 'maria.oliveira@email.com', perfil: 'LEITOR', cidadeId: 2, ativo: true, criadoEm: '2023-10-02T00:00:00Z' },
  { id: 3, nome: 'Pedro Santos', email: 'pedro.santos@email.com', perfil: 'LEITOR', cidadeId: 3, ativo: true, criadoEm: '2023-10-03T00:00:00Z' },
  { id: 4, nome: 'Ana Costa', email: 'ana.costa@email.com', perfil: 'LEITOR', cidadeId: 4, ativo: true, criadoEm: '2023-10-04T00:00:00Z' },
  { id: 5, nome: 'Lucas Pereira', email: 'lucas.pereira@email.com', perfil: 'LEITOR', cidadeId: 5, ativo: true, criadoEm: '2023-10-05T00:00:00Z' },
  { id: 6, nome: 'Fernanda Lima', email: 'fernanda.lima@email.com', perfil: 'AUTOR', cidadeId: 6, avatar: 'https://ui-avatars.com/api/?name=Fernanda+Lima', bio: 'Jornalista especializada em política.', ativo: true, criadoEm: '2023-09-01T00:00:00Z' },
  { id: 7, nome: 'Rafael Souza', email: 'rafael.souza@email.com', perfil: 'AUTOR', cidadeId: 7, ativo: true, criadoEm: '2023-09-02T00:00:00Z' },
  { id: 8, nome: 'Camila Ferreira', email: 'camila.ferreira@email.com', perfil: 'AUTOR', cidadeId: 8, ativo: true, criadoEm: '2023-09-03T00:00:00Z' },
  { id: 9, nome: 'Diego Almeida', email: 'diego.almeida@email.com', perfil: 'AUTOR', cidadeId: 9, ativo: true, criadoEm: '2023-09-04T00:00:00Z' },
  { id: 10, nome: 'Juliana Rodrigues', email: 'juliana.rodrigues@email.com', perfil: 'AUTOR', cidadeId: 10, ativo: true, criadoEm: '2023-09-05T00:00:00Z' },
  { id: 11, nome: 'Marcos Barbosa', email: 'marcos.barbosa@email.com', perfil: 'EDITOR', cidadeId: 11, ativo: true, criadoEm: '2023-08-01T00:00:00Z' },
  { id: 12, nome: 'Patricia Nunes', email: 'patricia.nunes@email.com', perfil: 'EDITOR', cidadeId: 12, ativo: true, criadoEm: '2023-08-02T00:00:00Z' },
  { id: 13, nome: 'Roberto Cardoso', email: 'roberto.cardoso@email.com', perfil: 'EDITOR', cidadeId: 13, ativo: true, criadoEm: '2023-08-03T00:00:00Z' },
  { id: 14, nome: 'Admin Master', email: 'admin@site.com', perfil: 'SUPERADMIN', cidadeId: 14, ativo: true, criadoEm: '2023-01-01T00:00:00Z' },
  { id: 15, nome: 'Super User', email: 'super@site.com', perfil: 'SUPERADMIN', cidadeId: 15, ativo: true, criadoEm: '2023-01-02T00:00:00Z' }
];