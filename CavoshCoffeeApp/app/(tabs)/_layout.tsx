// app/_layout.tsx
import React from 'react';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* pantalla inicial (welcome) */}
      <Stack.Screen name="index" />
      {/* auth */}
      <Stack.Screen name="auth/signin" />
      <Stack.Screen name="auth/register" />
      {/* tabs (mueve aquí la navegación por pestañas) */}
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
