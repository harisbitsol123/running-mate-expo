import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { useProgress } from './useProgress';
import { useProgressStyles } from './styles';

export default function ProgressScreen() {
  const styles = useProgressStyles();
  useProgress(); // Using the hook even if empty for consistency

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Progress
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Your running progress will appear here
      </ThemedText>
    </ThemedView>
  );
}

