import { useAuth } from '@/contexts/auth-context';
import { router } from 'expo-router';

export function useHome() {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  return {
    handleLogout,
  };
}

