// app/auth/register.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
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

export default function RegisterScreen() {
  const [activeTab, setActiveTab] = useState('register');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Let's get you registered!</Text>

      <View style={styles.tabContainer}>
        <TouchableOpacity onPress={() => router.push('/auth/signin')}>
          <Text style={[styles.tabText, activeTab === 'signin' && styles.activeTab]}>Sign In</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('register')}>
          <Text style={[styles.tabText, activeTab === 'register' && styles.activeTab]}>Register</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Icon name="person" size={20} color={Colors.gray} style={styles.inputIcon} />
          <TextInput placeholder="Full Name" placeholderTextColor={Colors.gray} style={styles.input} />
        </View>

        <View style={styles.inputWrapper}>
          <Icon name="email" size={20} color={Colors.gray} style={styles.inputIcon} />
          <TextInput placeholder="Email Address" placeholderTextColor={Colors.gray} style={styles.input} />
        </View>

        <View style={styles.inputWrapper}>
          <Icon name="lock" size={20} color={Colors.gray} style={styles.inputIcon} />
          <TextInput placeholder="Password" placeholderTextColor={Colors.gray} secureTextEntry={!showPassword} style={styles.input} />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Icon name={showPassword ? 'visibility' : 'visibility-off'} size={20} color={Colors.gray} />
          </TouchableOpacity>
        </View>

        <View style={styles.inputWrapper}>
          <Icon name="lock" size={20} color={Colors.gray} style={styles.inputIcon} />
          <TextInput placeholder="Confirm Password" placeholderTextColor={Colors.gray} secureTextEntry={!showConfirmPassword} style={styles.input} />
          <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
            <Icon name={showConfirmPassword ? 'visibility' : 'visibility-off'} size={20} color={Colors.gray} />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.registerButton} onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.registerButtonText}>Register</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>Or register with</Text>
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

      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/auth/signin')}>
          <Text style={styles.loginLink}>Login Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.secondary, padding: 20, justifyContent: 'center' },
  headerText: { color: Colors.white, fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  tabContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30 },
  tabText: { fontSize: 18, color: Colors.gray, marginHorizontal: 20, paddingBottom: 5 },
  activeTab: { color: Colors.primary, borderBottomColor: Colors.primary, fontWeight: '700' },
  inputContainer: { marginBottom: 20 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.darkGray, borderRadius: 8, marginBottom: 15, paddingHorizontal: 10 },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, color: Colors.white, paddingVertical: 12 },
  registerButton: { backgroundColor: '#0D1B2A', padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 20 },
  registerButtonText: { color: Colors.white, fontSize: 16, fontWeight: 'bold' },
  orText: { textAlign: 'center', color: Colors.gray, marginBottom: 15 },
  socialContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30 },
  socialButton: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginHorizontal: 10 },
  loginContainer: { flexDirection: 'row', justifyContent: 'center' },
  loginText: { color: Colors.gray },
  loginLink: { color: Colors.primary, fontWeight: 'bold' },
});
