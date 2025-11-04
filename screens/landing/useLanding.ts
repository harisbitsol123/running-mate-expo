import { router } from 'expo-router';

export function useLanding() {
  const handleGetStarted = () => {
    router.push('/(auth)/login');
  };

  return {
    handleGetStarted,
  };
}

