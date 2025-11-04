import { TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { useLanding } from './useLanding';
import { useLandingStyles } from './styles';

export default function LandingScreen() {
  const styles = useLandingStyles();
  const { handleGetStarted } = useLanding();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Welcome to Running Mate
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Your running companion for better workouts
      </ThemedText>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={handleGetStarted}
      >
        <ThemedText style={styles.buttonText}>Get Started</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

