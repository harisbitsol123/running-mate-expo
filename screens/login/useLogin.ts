import { useAuth } from '@/contexts/auth-context';
import { router } from 'expo-router';

export function useLogin() {
  const { login } = useAuth();

  const handleLogin = () => {
    login();
    router.replace('/(main)/(tabs)/home');
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(auth)/landing');
    }
  };

  return {
    handleLogin,
    handleBack,
  };
}

