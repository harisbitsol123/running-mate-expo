import { StyleSheet } from 'react-native';

export function useProgressStyles() {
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
      textAlign: 'center',
      opacity: 0.7,
    },
  });
}


