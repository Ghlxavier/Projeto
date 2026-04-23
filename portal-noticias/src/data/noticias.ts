import type { News } from '../types';

export const news: News[] = [
  {
    id: '1',
    title: 'Notícia 1 - Evento em São Paulo',
    content: 'Conteúdo detalhado da primeira notícia...',
    tags: ['1'],
    cityId: '1',
    ufId: 'SP',
    userId: '1',
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    title: 'Notícia 2 - Jogo no Rio',
    content: 'Conteúdo detalhado da segunda notícia...',
    tags: ['2'],
    cityId: '2',
    ufId: 'RJ',
    userId: '2',
    createdAt: '2024-01-02',
  },
];
