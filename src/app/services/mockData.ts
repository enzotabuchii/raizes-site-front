// Mock data service - Replace with actual NestJS API calls later

export interface Performance {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  time?: string;
}

export interface Member {
  id: string;
  name: string;
  role: string;
  joinedYear: number;
  imageUrl?: string;
  bio?: string;
}

export interface User {
  id: string;
  email?: string;
  role: 'admin' | 'visitor';
  name: string;
}

// Mock performances data
export const mockPerformances: Performance[] = [
  {
    id: '1',
    title: 'Festival de Folclore da Primavera',
    date: '2026-05-15',
    time: '19:00',
    location: 'Teatro Municipal, Lisboa',
    description: 'Apresentação especial com danças tradicionais do Minho e Douro.',
  },
  {
    id: '2',
    title: 'Noite de Fados e Tradições',
    date: '2026-06-08',
    time: '20:30',
    location: 'Centro Cultural de Sintra',
    description: 'Celebração da cultura portuguesa com música e dança tradicional.',
  },
  {
    id: '3',
    title: 'Festa de São João',
    date: '2026-06-23',
    time: '18:00',
    location: 'Praça do Comércio, Porto',
    description: 'Participação nas festividades de São João com danças populares.',
  },
  {
    id: '4',
    title: 'Mostra de Folclore Internacional',
    date: '2026-07-20',
    time: '19:30',
    location: 'Pavilhão Multiusos, Coimbra',
    description: 'Apresentação ao lado de grupos folclóricos internacionais.',
  },
];

// Mock members data
export const mockMembers: Member[] = [
  {
    id: '1',
    name: 'Ana Silva',
    role: 'Diretora Artística',
    joinedYear: 2015,
    bio: 'Fundadora do grupo, com 15 anos de experiência em danças tradicionais portuguesas.',
  },
  {
    id: '2',
    name: 'João Santos',
    role: 'Músico - Acordeão',
    joinedYear: 2016,
    bio: 'Especialista em música tradicional portuguesa, toca acordeão desde os 8 anos.',
  },
  {
    id: '3',
    name: 'Maria Oliveira',
    role: 'Dançarina',
    joinedYear: 2017,
    bio: 'Apaixonada por danças do Minho, participa em festivais nacionais e internacionais.',
  },
  {
    id: '4',
    name: 'Carlos Ferreira',
    role: 'Músico - Viola',
    joinedYear: 2018,
    bio: 'Toca viola tradicional portuguesa e ensina música folclórica.',
  },
  {
    id: '5',
    name: 'Isabel Costa',
    role: 'Dançarina',
    joinedYear: 2019,
    bio: 'Especialista em danças do Alentejo e coordenadora de coreografias.',
  },
  {
    id: '6',
    name: 'Pedro Almeida',
    role: 'Músico - Cavaquinho',
    joinedYear: 2020,
    bio: 'Jovem músico talentoso, traz energia renovada ao grupo.',
  },
  {
    id: '7',
    name: 'Sofia Rodrigues',
    role: 'Dançarina',
    joinedYear: 2021,
    bio: 'Dançarina versátil, conhecedora de várias tradições regionais portuguesas.',
  },
  {
    id: '8',
    name: 'Miguel Pereira',
    role: 'Coreógrafo',
    joinedYear: 2016,
    bio: 'Responsável pela criação e ensaio das coreografias tradicionais do grupo.',
  },
];

// Mock API functions (to be replaced with actual API calls)
export const performanceService = {
  getUpcoming: async (): Promise<Performance[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    const today = new Date();
    return mockPerformances.filter(p => new Date(p.date) >= today);
  },

  getAll: async (): Promise<Performance[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockPerformances;
  },
};

export const memberService = {
  getAll: async (): Promise<Member[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockMembers;
  },

  getById: async (id: string): Promise<Member | undefined> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockMembers.find(m => m.id === id);
  },
};

// Group information
export const groupInfo = {
  name: 'Raízes de Portugal',
  description: 'O Grupo Folclórico Raízes de Portugal é dedicado à preservação e divulgação das tradições culturais portuguesas. Fundado em 2015, o grupo apresenta danças, músicas e trajes típicos de diversas regiões de Portugal, mantendo viva a rica herança cultural do nosso país.',
  mission: 'Preservar e promover a cultura portuguesa através da música, dança e trajes tradicionais, transmitindo às novas gerações o amor pelas nossas raízes.',
  founded: 2015,
  contact: {
    email: 'contato@raizesdeportugal.pt',
    phone: '+351 21 234 5678',
    address: 'Rua das Tradições, 123, 1000-001 Lisboa, Portugal',
  },
  social: {
    facebook: 'https://facebook.com/raizesdeportugal',
    instagram: 'https://instagram.com/raizesdeportugal',
  },
};
