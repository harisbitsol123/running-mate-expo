import { StyleSheet } from 'react-native';

export function useHomeStyles() {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
    },
    title: {
      marginBottom: 10,
      textAlign: 'center',
    },
    subtitle: {
      marginBottom: 40,
      textAlign: 'center',
      opacity: 0.7,
    },
    logoutButton: {
      backgroundColor: '#dc3545',
      paddingHorizontal: 32,
      paddingVertical: 16,
      borderRadius: 8,
      minWidth: 200,
      alignItems: 'center',
    },
    logoutButtonText: {
      color: '#fff',
      fontWeight: '600',
      fontSize: 16,
    },
  });
}


