
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');
const Stack = createStackNavigator();

// Splash Screen Component
const SplashScreen = ({ navigation }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding1');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.splashContainer}>
      <View style={styles.splashContent}>
        <View style={styles.iconContainer}>
          <Text style={styles.tractorIcon}>🚜</Text>
        </View>
        <Text style={styles.splashTitle}>India's Digital</Text>
        <Text style={styles.splashTitle}>Kisan Bazaar</Text>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading results...</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Onboarding Screen 1
const OnboardingScreen1 = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.skipButton}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <View style={styles.contentContainer}>
        <View style={styles.imageContainer}>
          <View style={styles.seedIconContainer}>
            <Text style={styles.seedIcon}>🌱</Text>
          </View>
        </View>

        <Text style={styles.title}>Buy & Sell Quality</Text>
        <Text style={styles.title}>Seeds</Text>

        <Text style={styles.description}>
          Connect with trusted sellers and buyers across India.
        </Text>

        <View style={styles.pagination}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => navigation.navigate('Onboarding2')}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// Onboarding Screen 2
const OnboardingScreen2 = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.skipButton}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <View style={styles.contentContainer}>
        <View style={styles.imageContainer}>
          <View style={styles.tractorImageContainer}>
            <Text style={styles.tractorImageIcon}>🚜</Text>
          </View>
        </View>

        <Text style={styles.title}>Rent or Sell</Text>
        <Text style={styles.title}>Tractors & Tools</Text>

        <Text style={styles.description}>
          Easily rent your equipment for rent or sell. Find the best tools for
          your farm, right in your area.
        </Text>

        <View style={styles.pagination}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
        </View>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => navigation.navigate('Onboarding3')}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// Onboarding Screen 3
const OnboardingScreen3 = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.skipButton}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.skipText}>Back</Text>
      </TouchableOpacity>

      <View style={styles.contentContainer}>
        <View style={styles.imageContainer}>
          <View style={styles.languageIconContainer}>
            <Text style={styles.languageIcon}>🗣️</Text>
          </View>
        </View>

        <Text style={styles.title}>Connect Across</Text>
        <Text style={styles.title}>India, in Your</Text>
        <Text style={styles.title}>Language</Text>

        <Text style={styles.description}>
          Buy and sell with farmers from over the country. Our marketplace
          supports Indian languages for your convenience.
        </Text>

        <View style={styles.pagination}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
        </View>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.nextButtonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// Login Screen
const LoginScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <SafeAreaView style={styles.loginContainer}>
      <View style={styles.loginHeader}>
        <Text style={styles.logoIcon}>🌾</Text>
        <Text style={styles.languageSelector}>🌐 English</Text>
      </View>

      <View style={styles.loginContent}>
        <Text style={styles.loginTitle}>Welcome to the Farmer's</Text>
        <Text style={styles.loginTitle}>Marketplace</Text>

        <Text style={styles.loginSubtitle}>
          Enter your mobile number to continue
        </Text>

        <View style={styles.phoneInputContainer}>
          <Text style={styles.phoneLabel}>Mobile Number</Text>
          <View style={styles.phoneInput}>
            <Text style={styles.countryCode}>+91</Text>
            <Text style={styles.phoneInputText}>WHATSAPP</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.otpButton}>
          <Text style={styles.otpButtonText}>Get OTP</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Terms of Service Privacy Policy</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Main App Component


const styles = StyleSheet.create({
  // Splash Screen Styles
  splashContainer: {
    flex: 1,
    backgroundColor: '#2D5F3F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashContent: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#fff',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  tractorIcon: {
    fontSize: 40,
  },
  splashTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  loadingContainer: {
    marginTop: 40,
  },
  loadingText: {
    color: '#fff',
    fontSize: 14,
  },

  // Common Onboarding Styles
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  skipButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
  skipText: {
    fontSize: 16,
    color: '#333',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  imageContainer: {
    marginBottom: 40,
    marginTop: 60,
  },
  seedIconContainer: {
    width: 150,
    height: 150,
    backgroundColor: '#C8E6C9',
    borderRadius: 75,
    justifyContent: 'center',
    alignItems: 'center',
  },
  seedIcon: {
    fontSize: 60,
  },
  tractorImageContainer: {
    width: 200,
    height: 200,
    backgroundColor: '#AED581',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tractorImageIcon: {
    fontSize: 80,
  },
  languageIconContainer: {
    width: 150,
    height: 150,
    backgroundColor: '#C8E6C9',
    borderRadius: 75,
    justifyContent: 'center',
    alignItems: 'center',
  },
  languageIcon: {
    fontSize: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  pagination: {
    flexDirection: 'row',
    marginTop: 40,
    marginBottom: 30,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ddd',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#2D5F3F',
    width: 24,
  },
  nextButton: {
    backgroundColor: '#2D5F3F',
    paddingVertical: 16,
    paddingHorizontal: 80,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Login Screen Styles
  loginContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loginHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  logoIcon: {
    fontSize: 30,
  },
  languageSelector: {
    fontSize: 14,
    color: '#333',
  },
  loginContent: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 60,
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  loginSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
    marginBottom: 40,
  },
  phoneInputContainer: {
    marginBottom: 30,
  },
  phoneLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  phoneInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  countryCode: {
    fontSize: 16,
    color: '#333',
    marginRight: 10,
  },
  phoneInputText: {
    fontSize: 14,
    color: '#999',
  },
  otpButton: {
    backgroundColor: '#2D5F3F',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  otpButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});

