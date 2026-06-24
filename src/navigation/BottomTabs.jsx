import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Import your screens
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DailyTestScreen from '../screens/DailyTestScreen';
import ClassScreen from '../screens/ClassScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Daily Test') iconName = 'book-outline';
          else if (route.name === 'Class') iconName = 'play-circle-outline';
          else if (route.name === 'Profile') iconName = 'person-circle';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007bff',
        tabBarInactiveTintColor: 'gray',
        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 5,
        },
        tabBarStyle: {
          height: 70,
          paddingBottom: 10,
          paddingTop: 5,
        //   borderTopLeftRadius: 20,
        //   borderTopRightRadius: 20,
          position: 'absolute',
          backgroundColor: '#fff',
          elevation: 10,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={DailyTestScreen} />
      <Tab.Screen name="Add Post" component={ClassScreen} />
      <Tab.Screen name="Explore" component={ClassScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
