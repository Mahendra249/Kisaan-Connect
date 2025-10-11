// ProfileScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../components/Header';

// Reusable ListItem component
const ListItem = ({ image, title, subtitle, icon, iconBg }) => (
  <TouchableOpacity style={styles.listItem}>
    {image ? (
      <Image source={{ uri: image }} style={styles.listItemImage} />
    ) : (
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: iconBg || '#2563eb22' },
        ]}
      >
        {icon && <Ionicons name={icon} size={20} color="#2563eb" />}
      </View>
    )}
    <View style={styles.listItemContent}>
      <Text style={styles.listItemTitle}>{title}</Text>
      <Text style={styles.listItemSubtitle}>{subtitle}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
  </TouchableOpacity>
);

export default function ProfileScreen() {
  const [watchedClasses, setWatchedClasses] = useState([
    {
      title: 'Leadership Mastery',
      subtitle: '12 Lessons',
      image: 'https://i.pravatar.cc/150?img=12',
    },
  ]);

  const [attemptedTests, setAttemptedTests] = useState([
    {
      title: 'GK Test',
      subtitle: 'May 25, 2024 - 10:00 AM',
      icon: 'flask-outline',
      iconBg: '#2563eb22',
    },
    {
      title: 'Current Affair Test',
      subtitle: 'May 25, 2024 - 10:00 AM',
      icon: 'flask-outline',
      iconBg: '#2563eb22',
    },
    {
      title: 'History Test',
      subtitle: 'May 25, 2024 - 10:00 AM',
      icon: 'flask-outline',
      iconBg: '#2563eb22',
    },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Header
        title="Profile"
        showNotification={true}
        onNotificationPress={() => alert('Notifications!')}
      />

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Profile Image */}
        <View style={styles.profileContainer}>
          <View style={styles.profileImageWrapper}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
              style={styles.profileImage}
            />
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="pencil-outline" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.profileName}>Ethan Carter</Text>
          <Text style={styles.profileEmail}>ethan.carter@email.com</Text>
        </View>

        {/* Watched Classes */}
        <Text style={styles.sectionTitle}>Watched Classes</Text>
        {watchedClasses.map((cls, index) => (
          <ListItem
            key={index}
            title={cls.title}
            subtitle={cls.subtitle}
            image={cls.image}
          />
        ))}

        {/* Attempted Tests */}
        <Text style={styles.sectionTitle}>Attempted Tests</Text>
        {attemptedTests.map((test, index) => (
          <ListItem
            key={index}
            title={test.title}
            subtitle={test.subtitle}
            icon={test.icon}
            iconBg={test.iconBg}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  profileContainer: { alignItems: 'center', marginBottom: 20 },
  profileImageWrapper: { position: 'relative' },
  profileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 8 },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileName: { fontSize: 18, fontWeight: '700', color: '#1e293b' },
  profileEmail: { fontSize: 12, color: '#64748b' },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e293b',
    marginVertical: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
      },
      android: { elevation: 2 },
    }),
  },
  listItemImage: { width: 50, height: 50, borderRadius: 10, marginRight: 10 },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  listItemContent: { flex: 1 },
  listItemTitle: { fontSize: 14, fontWeight: '600', color: '#1e293b' },
  listItemSubtitle: { fontSize: 10, color: '#64748b', marginTop: 2 },
});
