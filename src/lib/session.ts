import { UserRole, User } from '@/types';
import { mockUsers } from './mock-db';

export function getInitialUserRole(): UserRole {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('nexstaff_active_role');
    if (saved && ['ADMIN', 'HR', 'MD', 'EMPLOYEE'].includes(saved)) {
      return saved as UserRole;
    }
  }
  return 'ADMIN'; // Default role for demonstration
}

export function getCurrentUser(role: UserRole): User {
  const user = mockUsers.find((u) => u.role === role);
  return user || mockUsers[2]; // Default to Admin
}
