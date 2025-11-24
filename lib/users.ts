// Definição dos tipos de usuário e níveis de acesso
export type UserRole = 'admin' | 'gerente' | 'editor' | 'leitor';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // Senha hash
  role: UserRole;
  active: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Permissões por nível de acesso
export const rolePermissions = {
  admin: {
    canViewDashboard: true,
    canManageUsers: true,
    canManageSettings: true,
    canManageProjects: true,
    canManageMessages: true,
    canManageSchedule: true,
    canDeleteData: true,
    canExportData: true,
    canImportData: true,
    canViewSite: true,
  },
  gerente: {
    canViewDashboard: true,
    canManageUsers: false,
    canManageSettings: true,
    canManageProjects: true,
    canManageMessages: true,
    canManageSchedule: true,
    canDeleteData: true,
    canExportData: true,
    canImportData: true,
    canViewSite: true,
  },
  editor: {
    canViewDashboard: true,
    canManageUsers: false,
    canManageSettings: false,
    canManageProjects: true,
    canManageMessages: true,
    canManageSchedule: true,
    canDeleteData: false,
    canExportData: true,
    canImportData: false,
    canViewSite: true,
  },
  leitor: {
    canViewDashboard: true,
    canManageUsers: false,
    canManageSettings: false,
    canManageProjects: false,
    canManageMessages: true,
    canManageSchedule: false,
    canDeleteData: false,
    canExportData: false,
    canImportData: false,
    canViewSite: true,
  }
};

// Usuários de exemplo (em produção, isso viria de um banco de dados)
export const users: User[] = [
  {
    id: '1',
    name: 'Administrador',
    email: 'admin@solarpulse.com.br',
  password: '$2b$10$PQt71nq6iy/d32JV7BuVPuNB8jlLoJtz3iFwPavIiUYfIhyt49DcO', // hash para 'admin123'
    role: 'admin',
    active: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Gerente de Projetos',
    email: 'gerente@solarpulse.com.br',
  password: '$2b$10$PQt71nq6iy/d32JV7BuVPuNB8jlLoJtz3iFwPavIiUYfIhyt49DcO', // hash para 'admin123'
    role: 'gerente',
    active: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'Editor de Conteúdo',
    email: 'editor@solarpulse.com.br',
  password: '$2b$10$PQt71nq6iy/d32JV7BuVPuNB8jlLoJtz3iFwPavIiUYfIhyt49DcO', // hash para 'admin123'
    role: 'editor',
    active: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    name: 'Leitor',
    email: 'leitor@solarpulse.com.br',
  password: '$2b$10$PQt71nq6iy/d32JV7BuVPuNB8jlLoJtz3iFwPavIiUYfIhyt49DcO', // hash para 'admin123'
    role: 'leitor',
    active: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];

// Função para verificar se um usuário tem uma permissão específica
export function hasPermission(user: User, permission: keyof typeof rolePermissions.admin): boolean {
  if (!user || !user.active) return false;
  return rolePermissions[user.role][permission] === true;
}

// Função para obter um usuário pelo email
export function getUserByEmail(email: string): User | undefined {
  return users.find(user => user.email === email && user.active);
}

// Função para obter um usuário pelo ID
export function getUserById(id: string): User | undefined {
  return users.find(user => user.id === id && user.active);
}