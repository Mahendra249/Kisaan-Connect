// import React, { useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   SafeAreaView,
//   StatusBar,
//   TouchableOpacity,
//   FlatList,
//   Animated,
//   Dimensions,
//   Image,
// } from 'react-native';
// import logo from '../assets/Images/logo.png';
// import test from '../assets/Images/test.png';
// import goal from '../assets/Images/goal.png';
// import teacher from '../assets/Images/teacher.png';

// const { width, height } = Dimensions.get('window');

// const slides = [
//   {
//     id: '1',
//     title: 'Welcome to Tejas Academy',
//     description: 'Your gateway to academic excellence and success',
//     bgColor: '#2563eb',
//     img: logo,
//   },
//   {
//     id: '2',
//     title: 'Learn from\nExpert Teachers',
//     description: 'Get guidance from experienced educators and mentors',
//     bgColor: '#1d4ed8',
//     img: teacher,
//   },
//   {
//     id: '3',
//     title: 'Daily\nTest Series',
//     description: 'Practice with mock tests and track your progress daily',
//     bgColor: '#2563eb',
//     img: test,
//   },
//   {
//     id: '4',
//     title: 'Achieve Your\nDream Goals',
//     description: 'Excel in RPSC, UPSC, and other competitive exams',
//     bgColor: '#1d4ed8',
//     img: goal,
//   },
// ];

// const OnboardingScreen = ({ navigation }) => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const scrollX = useRef(new Animated.Value(0)).current;
//   const slidesRef = useRef(null);

//   const viewableItemsChanged = useRef(({ viewableItems }) => {
//     setCurrentIndex(viewableItems[0]?.index || 0);
//   }).current;

//   const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

//   const scrollTo = () => {
//     if (currentIndex < slides.length - 1) {
//       slidesRef.current.scrollToIndex({ index: currentIndex + 1 });
//     } else {
//       // Navigate to Signup screen
//       navigation.navigate('Login');
//     }
//   };

//   const skipToEnd = () => {
//     navigation.navigate('Login');
//   };

//   const Slide = ({ item }) => {
//     return (
//       <View style={[styles.slide, { backgroundColor: item.bgColor }]}>
//         <View style={styles.contentContainer}>
//           {/* Icon Container with Animation */}
//           <View style={styles.iconContainer}>
//             <View style={styles.iconCircle}>
//               <Image style={{ height: 140, width: 140 }} source={item.img} />
//             </View>
//             {/* Decorative circles */}
//             <View style={[styles.decorCircle, styles.decorCircle1]} />
//             <View style={[styles.decorCircle, styles.decorCircle2]} />
//             <View style={[styles.decorCircle, styles.decorCircle3]} />
//           </View>

//           {/* Text Content */}
//           <View style={styles.textContainer}>
//             <Text style={styles.title}>{item.title}</Text>
//             <Text style={styles.description}>{item.description}</Text>
//           </View>
//         </View>

//         {/* Wave decoration at bottom */}
//         <View style={styles.waveContainer}>
//           <View style={styles.wave} />
//         </View>
//       </View>
//     );
//   };

//   const Paginator = () => {
//     return (
//       <View style={styles.paginatorContainer}>
//         {slides.map((_, index) => {
//           const inputRange = [
//             (index - 1) * width,
//             index * width,
//             (index + 1) * width,
//           ];

//           const dotWidth = scrollX.interpolate({
//             inputRange,
//             outputRange: [10, 24, 10],
//             extrapolate: 'clamp',
//           });

//           const opacity = scrollX.interpolate({
//             inputRange,
//             outputRange: [0.3, 1, 0.3],
//             extrapolate: 'clamp',
//           });

//           return (
//             <Animated.View
//               style={[styles.dot, { width: dotWidth, opacity }]}
//               key={index.toString()}
//             />
//           );
//         })}
//       </View>
//     );
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#2563eb" />

//       {currentIndex < slides.length - 1 && (
//         <TouchableOpacity style={styles.skipButton} onPress={skipToEnd}>
//           <Text style={styles.skipText}>Skip</Text>
//         </TouchableOpacity>
//       )}

//       <FlatList
//         data={slides}
//         renderItem={({ item }) => <Slide item={item} />}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         pagingEnabled
//         bounces={false}
//         keyExtractor={item => item.id}
//         onScroll={Animated.event(
//           [{ nativeEvent: { contentOffset: { x: scrollX } } }],
//           { useNativeDriver: false },
//         )}
//         scrollEventThrottle={32}
//         onViewableItemsChanged={viewableItemsChanged}
//         viewabilityConfig={viewConfig}
//         ref={slidesRef}
//       />

//       {/* Bottom Controls */}
//       <View style={styles.bottomContainer}>
//         <Paginator />

//         <TouchableOpacity style={styles.nextButton} onPress={scrollTo}>
//           <Text style={styles.nextButtonText}>
//             {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
//           </Text>
//           <Text style={styles.arrow}>→</Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// };

// export default OnboardingScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#2563eb',
//   },
//   slide: {
//     width: width,
//     height: height,
//     justifyContent: 'space-between',
//   },
//   skipButton: {
//     position: 'absolute',
//     top: 50,
//     right: 20,
//     zIndex: 100,
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     borderRadius: 20,
//   },
//   skipText: {
//     color: '#ffffff',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   contentContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 30,
//   },
//   iconContainer: {
//     position: 'relative',
//     marginBottom: 60,
//   },
//   iconCircle: {
//     width: 180,
//     height: 180,
//     borderRadius: 100,
//     backgroundColor: 'rgba(255, 255, 255, 0.41)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 3,
//     borderColor: 'rgba(255, 255, 255, 0.4)',
//   },
//   iconText: {
//     fontSize: 80,
//   },
//   decorCircle: {
//     position: 'absolute',
//     borderRadius: 999,
//     backgroundColor: 'rgba(255, 255, 255, 0.15)',
//   },
//   decorCircle1: {
//     width: 80,
//     height: 80,
//     top: -20,
//     right: -30,
//   },
//   decorCircle2: {
//     width: 60,
//     height: 60,
//     bottom: -10,
//     left: -20,
//   },
//   decorCircle3: {
//     width: 40,
//     height: 40,
//     top: 20,
//     left: -40,
//   },
//   textContainer: {
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: '800',
//     color: '#ffffff',
//     textAlign: 'center',
//     marginBottom: 16,
//     lineHeight: 40,
//   },
//   description: {
//     fontSize: 16,
//     color: 'rgba(255, 255, 255, 0.9)',
//     textAlign: 'center',
//     lineHeight: 24,
//     paddingHorizontal: 10,
//   },
//   waveContainer: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     height: 200,
//     overflow: 'hidden',
//   },
//   wave: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     height: 200,
//     backgroundColor: 'rgba(255, 255, 255, 0.1)',
//     borderTopLeftRadius: 200,
//     borderTopRightRadius: 200,
//     transform: [{ scaleX: 2 }],
//   },
//   bottomContainer: {
//     position: 'absolute',
//     bottom: 50,
//     left: 0,
//     right: 0,
//     paddingHorizontal: 30,
//   },
//   paginatorContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 30,
//   },
//   dot: {
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: '#ffffff',
//     marginHorizontal: 4,
//   },
//   nextButton: {
//     backgroundColor: '#ffffff',
//     height: 56,
//     borderRadius: 28,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 8,
//   },
//   nextButtonText: {
//     color: '#2563eb',
//     fontSize: 16,
//     fontWeight: '700',
//     marginRight: 8,
//   },
//   arrow: {
//     color: '#2563eb',
//     fontSize: 20,
//     fontWeight: '700',
//   },
// });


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
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#fff' },
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding1" component={OnboardingScreen1} />
        <Stack.Screen name="Onboarding2" component={OnboardingScreen2} />
        <Stack.Screen name="Onboarding3" component={OnboardingScreen3} />
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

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

export default App;
