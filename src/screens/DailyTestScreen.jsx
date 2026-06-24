import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../components/Header';

export default function DailyTestScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Header
        title="Daily Test"
        showNotification={true}
        onNotificationPress={() => alert('Notifications!')}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Summary Cards */}
        <View style={styles.cardGrid}>
          <View style={styles.card}>
            <View style={[styles.iconWrapper, { backgroundColor: '#e0e7ff' }]}>
              <Ionicons name="school-outline" size={22} color="#2563eb" />
            </View>
            <Text style={styles.cardTitle}>Subjects</Text>
            <Text style={styles.cardValue}>7</Text>
          </View>

          <View style={styles.card}>
            <View style={[styles.iconWrapper, { backgroundColor: '#ffedd5' }]}>
              <Ionicons name="time-outline" size={22} color="#fb923c" />
            </View>
            <Text style={styles.cardTitle}>Tests Today</Text>
            <Text style={styles.cardValue}>2</Text>
          </View>
        </View>

        {/* Progress Section */}
        <Text style={styles.sectionTitle}>Progress</Text>
        <View style={styles.progressCard}>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>History</Text>
            <Text style={styles.progressValue}>60%</Text>
          </View>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: '60%' }]} />
          </View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Geography</Text>
            <Text style={styles.progressValue}>45%</Text>
          </View>
          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarFill,
                { width: '45%', backgroundColor: '#f97316' },
              ]}
            />
          </View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Polity</Text>
            <Text style={styles.progressValue}>70%</Text>
          </View>
          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarFill,
                { width: '70%', backgroundColor: '#10b981' },
              ]}
            />
          </View>
        </View>

        {/* Current Tests */}
        <Text style={styles.sectionTitle}>Current Tests</Text>
        <View style={styles.testCard}>
          <View>
            <Text style={styles.testTitle}>History - Ancient India</Text>
            <Text style={styles.testDate}>10th Oct 2025, 9:00 AM</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="arrow-forward-outline" size={20} color="#2563eb" />
          </TouchableOpacity>
        </View>

        <View style={styles.testCard}>
          <View>
            <Text style={styles.testTitle}>Geography - India & World</Text>
            <Text style={styles.testDate}>10th Oct 2025, 11:00 AM</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="arrow-forward-outline" size={20} color="#2563eb" />
          </TouchableOpacity>
        </View>

        {/* Upcoming Tests */}
        <Text style={styles.sectionTitle}>Upcoming Tests</Text>
        <View style={styles.testCard}>
          <View>
            <Text style={styles.testTitle}>Polity - Constitution</Text>
            <Text style={styles.testDate}>12th Oct 2025, 10:00 AM</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="arrow-forward-outline" size={20} color="#2563eb" />
          </TouchableOpacity>
        </View>

        <View style={styles.testCard}>
          <View>
            <Text style={styles.testTitle}>Economy - Budget & Policies</Text>
            <Text style={styles.testDate}>12th Oct 2025, 2:00 PM</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="arrow-forward-outline" size={20} color="#2563eb" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    marginBottom: 44,
  },

  scroll: {
    padding: 16,
    paddingBottom: 30,
  },
  cardGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  iconWrapper: {
    padding: 8,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748b',
  },
  cardValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 10,
    marginTop: 16,
  },
  progressCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabel: { fontWeight: '600', color: '#1e293b', fontSize: 14 },
  progressValue: { fontWeight: '600', color: '#2563eb', fontSize: 14 },
  progressBarBackground: {
    height: 6,
    borderRadius: 6,
    backgroundColor: '#dbeafe',
  },
  progressBarFill: {
    height: 6,
    backgroundColor: '#2563eb',
    borderRadius: 6,
  },
  testCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  testTitle: { fontWeight: '600', fontSize: 14, color: '#1e293b' },
  testDate: { fontSize: 12, color: '#6b7280', marginTop: 2 },
});
