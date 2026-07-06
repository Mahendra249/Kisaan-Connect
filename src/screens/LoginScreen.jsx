import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>🌾</Text>
        <Text style={styles.language}>English</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to the Farmer's</Text>
        <Text style={styles.title}>Marketplace</Text>
        <Text style={styles.subtitle}>
          Enter your mobile number to continue
        </Text>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Mobile Number</Text>
          <View style={styles.phoneRow}>
            <Text style={styles.countryCode}>+91</Text>
            <TextInput
              style={styles.textInput}
              keyboardType="phone-pad"
              placeholder="98765 43210"
              placeholderTextColor="#999"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.replace('MainTabs')}
        >
          <Text style={styles.buttonText}>Get OTP</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Terms of Service Privacy Policy</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 44,
  },
  logo: {
    fontSize: 28,
  },
  language: {
    fontSize: 14,
    color: '#2D5F3F',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
  },
  subtitle: {
    marginTop: 12,
    color: '#666',
    lineHeight: 24,
  },
  inputGroup: {
    marginTop: 32,
  },
  inputLabel: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E3E3E3',
    borderRadius: 12,
    backgroundColor: '#F8F8F8',
    paddingHorizontal: 14,
    paddingVertical: 16,
  },
  countryCode: {
    fontSize: 16,
    color: '#111',
    marginRight: 14,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#111',
  },
  button: {
    marginTop: 30,
    backgroundColor: '#2D5F3F',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerText: {
    color: '#999',
    fontSize: 12,
  },
});

export default LoginScreen;
