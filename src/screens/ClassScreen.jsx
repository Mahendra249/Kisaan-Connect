import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../components/Header';
import ClassCard from '../components/ClassCard';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;

const ClassScreen = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'all', label: 'All Classes', icon: 'grid-outline' },
    { id: 'live', label: 'Live Now', icon: 'radio-outline' },
    { id: 'upcoming', label: 'Upcoming', icon: 'time-outline' },
    { id: 'watched', label: 'Watched', icon: 'checkmark-circle-outline' },
  ];

  const classes = [
    {
      id: 1,
      title: 'Advanced Mathematics - Calculus Integration',
      subject: 'Mathematics',
      instructor: 'Dr. Sarah Johnson',
      thumbnail:
        'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=225&fit=crop',
      duration: '1:45:30',
      views: '12.5K',
      status: 'live',
      liveViewers: 234,
    },
    {
      id: 2,
      title: 'Organic Chemistry - Reaction Mechanisms',
      subject: 'Chemistry',
      instructor: 'Prof. Michael Chen',
      thumbnail:
        'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=225&fit=crop',
      duration: '2:15:00',
      views: '8.3K',
      status: 'upcoming',
      startTime: '2:00 PM',
    },
    {
      id: 3,
      title: 'Physics - Quantum Mechanics Fundamentals',
      subject: 'Physics',
      instructor: 'Dr. Emily Rodriguez',
      thumbnail:
        'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=225&fit=crop',
      duration: '1:30:00',
      views: '15.2K',
      status: 'watched',
      progress: 85,
    },
    {
      id: 4,
      title: 'Computer Science - Data Structures & Algorithms',
      subject: 'Computer Science',
      instructor: 'Prof. David Kumar',
      thumbnail:
        'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=225&fit=crop',
      duration: '2:00:00',
      views: '20.1K',
      status: 'watched',
      progress: 100,
    },
    {
      id: 5,
      title: 'Biology - Cell Structure and Functions',
      subject: 'Biology',
      instructor: 'Dr. Lisa Anderson',
      thumbnail:
        'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400&h=225&fit=crop',
      duration: '1:20:00',
      views: '9.7K',
      status: 'upcoming',
      startTime: '4:30 PM',
    },
    {
      id: 6,
      title: 'English Literature - Shakespeare Analysis',
      subject: 'English',
      instructor: 'Prof. Robert Williams',
      thumbnail:
        'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=225&fit=crop',
      duration: '1:40:00',
      views: '6.8K',
      status: 'all',
    },
  ];

  const filteredClasses = classes.filter(cls => {
    const matchesTab = activeTab === 'all' || cls.status === activeTab;
    const matchesSearch =
      cls.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <Header
        title="Classes"
        showNotification={true}
        onNotificationPress={() => console.log('Notifications!')}
      />

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContent}
        >
          {tabs.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                style={[
                  styles.tab,
                  isActive ? styles.tabActive : styles.tabInactive,
                ]}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={tab.icon}
                  size={16}
                  color={isActive ? 'white' : '#6b7280'}
                />
                <Text
                  style={[
                    styles.tabText,
                    isActive ? styles.tabTextActive : styles.tabTextInactive,
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Classes List */}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {filteredClasses.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <Ionicons name="school-outline" size={64} color="#d1d5db" />
            </View>
            <Text style={styles.emptyTitle}>No classes found</Text>
            <Text style={styles.emptyText}>
              Try adjusting your search or filters
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => {
                setSearchQuery('');
                setActiveTab('all');
              }}
            >
              <Text style={styles.emptyButtonText}>Clear Filters</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.grid}>
            {filteredClasses.map(classItem => (
              <ClassCard
                key={classItem.id}
                classItem={classItem}
                onPress={() => console.log('Pressed class', classItem.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ClassScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    marginBottom: 44,
  },
  searchSection: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1f2937',
    fontWeight: '400',
  },
  resultsContainer: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultsText: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '600',
  },
  tabsContainer: {
    backgroundColor: 'white',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  tabsContent: {
    paddingHorizontal: 16,
    gap: 10,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    gap: 6,
  },
  tabActive: {
    backgroundColor: '#2563eb',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  tabInactive: {
    backgroundColor: '#f3f4f6',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
  },
  tabTextActive: {
    color: 'white',
  },
  tabTextInactive: {
    color: '#6b7280',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  grid: {
    padding: 16,
    gap: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  emptyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
