import { StyleSheet } from 'react-native';

export function useLoginStyles() {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
    },
    title: {
      marginBottom: 40,
      textAlign: 'center',
    },
    button: {
      backgroundColor: '#0a7ea4',
      paddingHorizontal: 32,
      paddingVertical: 16,
      borderRadius: 8,
      minWidth: 200,
      alignItems: 'center',
      marginBottom: 20,
    },
    buttonText: {
      color: '#fff',
      fontWeight: '600',
      fontSize: 16,
    },
    backButton: {
      paddingVertical: 12,
      paddingHorizontal: 24,
    },
    backButtonText: {
      color: '#0a7ea4',
      fontSize: 16,
    },
  });
}


