import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { useMates } from './useMates';
import { useMatesStyles } from './styles';

export default function MatesScreen() {
  const styles = useMatesStyles();
  useMates(); // Using the hook even if empty for consistency

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Mates
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Your running mates will appear here
      </ThemedText>
    </ThemedView>
  );
}

