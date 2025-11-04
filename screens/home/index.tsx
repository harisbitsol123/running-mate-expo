import { TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { useHome } from './useHome';
import { useHomeStyles } from './styles';

export default function HomeScreen() {
  const styles = useHomeStyles();
  const { handleLogout } = useHome();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Home
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Welcome to the Home tab
      </ThemedText>
      
      <TouchableOpacity 
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <ThemedText style={styles.logoutButtonText}>Logout</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

