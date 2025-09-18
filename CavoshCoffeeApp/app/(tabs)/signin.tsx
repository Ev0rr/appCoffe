// app/auth/signin.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useRouter } from 'expo-router';

let Colors;
try {
  Colors = require('../../utils/colors').Colors;
} catch {
  Colors = {
    primary: '#FF7F32',
    secondary: '#1E2A38',
    white: '#FFFFFF',
    gray: '#A0A0A0',
    darkGray: '#2D2D2D',
  };
}

export default function SignIn() {
  const [activeTab, setActiveTab] = useState('signin');
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <TouchableOpacity onPress={() => { setActiveTab('signin'); /* estamos en signin */ }}>
          <Text style={[styles.tabText, activeTab === 'signin' && styles.activeTab]}>Sign In</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setActiveTab('register'); router.push('/auth/register'); }}>
          <Text style={[styles.tabText, activeTab === 'register' && styles.activeTab]}>Register</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <FontAwesome name="envelope" size={20} color={Colors.gray} style={styles.inputIcon} />
          <TextInput placeholder="Email" placeholderTextColor={Colors.gray} style={styles.input} />
        </View>

        <View style={styles.inputWrapper}>
          <AntDesign name="lock" size={20} color={Colors.gray} style={styles.inputIcon} />
          <TextInput placeholder="Password" placeholderTextColor={Colors.gray} secureTextEntry style={styles.input} />
          <TouchableOpacity>
            <Text style={styles.forgotPassword}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.loginButtonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>Or login with</Text>
      <View style={styles.socialContainer}>
        <TouchableOpacity style={[styles.socialButton, { backgroundColor: '#3b5998' }]}>
          <FontAwesome name="facebook" size={20} color={Colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.socialButton, { backgroundColor: '#DB4437' }]}>
          <AntDesign name="google" size={20} color={Colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.socialButton, { backgroundColor: '#000000' }]}>
          <AntDesign name="apple1" size={20} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/auth/register')}>
          <Text style={styles.registerLink}>Register Now!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.secondary, padding: 20, justifyContent: 'center' },
  tabContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30 },
  tabText: { fontSize: 18, color: Colors.gray, marginHorizontal: 20, paddingBottom: 5 },
  activeTab: { color: Colors.primary, fontWeight: '700' },
  inputContainer: { marginBottom: 20 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.darkGray, borderRadius: 8, marginBottom: 15, paddingHorizontal: 10 },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, color: Colors.white, paddingVertical: 12 },
  forgotPassword: { color: Colors.primary, fontSize: 12 },
  loginButton: { backgroundColor: '#0D1B2A', padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 20 },
  loginButtonText: { color: Colors.white, fontSize: 16, fontWeight: 'bold' },
  orText: { textAlign: 'center', color: Colors.gray, marginBottom: 15 },
  socialContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30 },
  socialButton: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginHorizontal: 10 },
  registerContainer: { flexDirection: 'row', justifyContent: 'center' },
  registerText: { color: Colors.gray },
  registerLink: { color: Colors.primary, fontWeight: 'bold' },
});
