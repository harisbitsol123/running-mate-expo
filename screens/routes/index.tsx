import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { useRoutes } from './useRoutes';
import { useRoutesStyles } from './styles';

export default function RoutesScreen() {
  const styles = useRoutesStyles();
  useRoutes(); // Using the hook even if empty for consistency

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Routes
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Your running routes will appear here
      </ThemedText>
    </ThemedView>
  );
}

