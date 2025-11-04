import { AuthContext } from '@/contexts/auth-context';
import { Redirect, Stack } from 'expo-router';
import { useContext } from 'react';

export default function AuthLayout() {
  // Use useContext directly to avoid hook call issues during initial render
  const authContext = useContext(AuthContext);

  // If context is not available yet, just render the stack (shouldn't happen but safety check)
  if (!authContext) {
    return (
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'default',
          gestureEnabled: true,
          gestureDirection: 'horizontal',
          fullScreenGestureEnabled: true,
        }}
      >
        <Stack.Screen name='landing' />
        <Stack.Screen name='login' />
      </Stack>
    );
  }

  const { isAuthenticated } = authContext;

  if (isAuthenticated) {
    return <Redirect href={'/(main)/(tabs)/home' as any} />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'default',
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        fullScreenGestureEnabled: true,
      }}
    >
      <Stack.Screen
        name='landing'
        options={{
          gestureEnabled: true,
        }}
      />
      <Stack.Screen
        name='login'
        options={{
          gestureEnabled: true,
          gestureDirection: 'horizontal',
        }}
      />
    </Stack>
  );
}
