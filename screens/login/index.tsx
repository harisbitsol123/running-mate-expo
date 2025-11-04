import { TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { useLogin } from './useLogin';
import { useLoginStyles } from './styles';

export default function LoginScreen() {
  const styles = useLoginStyles();
  const { handleLogin, handleBack } = useLogin();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type='title' style={styles.title}>
        Login
      </ThemedText>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <ThemedText style={styles.buttonText}>Login</ThemedText>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={handleBack}
      >
        <ThemedText style={styles.backButtonText}>Back to Landing</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

