import { AuthContext } from '@/contexts/auth-context';
import { Redirect, Stack } from 'expo-router';
import { useContext } from 'react';

export default function MainLayout() {
  // Use useContext directly to avoid hook call issues during initial render
  const authContext = useContext(AuthContext);

  // If context is not available yet, redirect to auth (safety check)
  if (!authContext || !authContext.isAuthenticated) {
    return <Redirect href={'/(auth)/landing' as any} />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
        animation: 'default',
        fullScreenGestureEnabled: true,
      }}
    >
      <Stack.Screen
        name='(tabs)'
        options={{
          headerShown: false,
          gestureEnabled: true,
        }}
      />
    </Stack>
  );
}
