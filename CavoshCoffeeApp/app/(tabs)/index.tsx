// app/index.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';

let Colors;
try {
  // intenta alias (si tienes @ configurado)
  Colors = require('@/utils/colors').Colors;
} catch {
  // fallback si la importación falla
  Colors = {
    primary: '#6F4E37',
    secondary: '#2D2D2D',
    white: '#FFFFFF',
  };
}

const GlobalStyles = {
  button: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
};

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Icon name="local-cafe" size={80} color={Colors.primary} />
        </View>
        <Text style={styles.welcomeTitle}>Welcome to</Text>
        <Text style={styles.brandTitle}>Cavosh</Text>
        <TouchableOpacity
          style={[GlobalStyles.button, { marginTop: 40 }]}
          onPress={() => router.push('/auth/signin')}
        >
          <Text style={GlobalStyles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: { alignItems: 'center' },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeTitle: { color: Colors.white, fontSize: 18, marginBottom: 5 },
  brandTitle: { color: Colors.primary, fontSize: 32, fontWeight: 'bold' },
});
