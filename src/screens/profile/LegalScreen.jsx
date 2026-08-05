import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GREEN = '#2d7a22';
const BG = '#f5f5f0';

const POLICY_TEXT = `At AgriGrow, we are committed to protecting the privacy and security of all our users' agricultural data. This policy outlines how we handle the information you provide while using our platform to grow your business.

1. Introduction

AgriGrow ("we," "us," or "our") operates the AgriGrow mobile application and platform. Our mission is to empower farmers with data-driven insights. By using our services, you consent to the data practices described in this statement. The policy applies to all visitors, users, and others who access the Service.

2. Data Collection

We collect several different types of information for the purposes of providing and improving our Service to you:

Personal Identification Information: Name, email address, phone number, and physical farm location.

Agricultural Data: Crop types, soil health reports, yield history, and equipment usage logs.

Usage Data: Information as how the Service is accessed and used, including your device's IP address, browser type, and pages visited.

Location Data: We may use and store information about your location if you give us permission to do so, specifically for precision farming features.

3. How We Use Your Information

AgriGrow uses the collected data for various purposes:

• To provide and maintain our Service, including monitoring usage.
• To notify you about changes to our platform or seasonal planting alerts.
• To provide customer support and gather analysis to improve the Service.
• To offer tailored agricultural advice based on your specific farm profile.

4. Data Sharing and Disclosure

We do not sell your personal agricultural data to third parties. We may share aggregated, non-personally identifiable data with research institutions to advance agricultural science. We may disclose your Personal Data in the good faith belief that such action is necessary to comply with a legal obligation or protect the personal safety of users.

5. Data Security

The security of your data is important to us, but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data including end-to-end encryption for the app majority, we cannot guarantee its absolute security.

Have questions?
Our legal team is available to clarify any sections of these documents.

Regulatory Compliance

We comply with global data protection standards and regional agricultural privacy laws.`;

const TERMS_TEXT = `These Terms of Service govern your use of the AgriGrow platform and services.

1. Acceptance of Terms

By accessing or using AgriGrow, you agree to be bound by these Terms. If you disagree with any part, you may not access the service.

2. Use of Services

You agree to use the platform only for lawful purposes. You must not misuse our services or try to access them using methods other than the interface we provide.

3. Marketplace Rules

All listings must be accurate and genuine. Fraudulent listings or misrepresentation will result in immediate account suspension and may be reported to authorities.

4. Payments & Rentals

All transactions are facilitated through our secure payment gateway. Rental agreements are binding once confirmed. Cancellation policies apply as outlined per listing.

5. Intellectual Property

The service and its original content remain the exclusive property of AgriGrow Technologies Private Limited.

© 2024 AgriGrow Technologies Private Limited`;

const TABS = ['Privacy Policy', 'Terms of Service'];

export default function LegalScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Legal</Text>
        <View style={styles.headerBrand}>
          <MaterialCommunityIcons name="sprout" size={18} color={GREEN} />
        </View>
      </View>

      {/* Last updated */}
      <Text style={styles.lastUpdated}>Last Updated: June 15, 2024</Text>

      {/* Search */}
      <View style={styles.searchBox}>
        <Ionicons
          name="search"
          size={16}
          color="#aaa"
          style={{ marginRight: 8 }}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search terms, data usage, or obligations..."
          placeholderTextColor="#aaa"
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {TABS.map((t, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.tab, activeTab === i && styles.tabActive]}
            onPress={() => setActiveTab(i)}
          >
            <Text
              style={[styles.tabText, activeTab === i && styles.tabTextActive]}
            >
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionHead}>Policy Overview</Text>
        <Text style={styles.bodyText}>
          {activeTab === 0 ? POLICY_TEXT : TERMS_TEXT}
        </Text>

        {/* Contact support */}
        <TouchableOpacity style={styles.contactBtn}>
          <Text style={styles.contactBtnText}>Contact Support</Text>
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    gap: 8,
  },
  backBtn: { padding: 4 },
  headerTitle: { flex: 1, fontSize: 17, fontWeight: '700', color: '#111' },
  headerBrand: {},
  lastUpdated: {
    fontSize: 11,
    color: '#888',
    paddingHorizontal: 16,
    marginBottom: 8,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
    borderRadius: 10,
    marginHorizontal: 16,
    paddingHorizontal: 12,
    height: 40,
    marginBottom: 12,
  },
  searchInput: { flex: 1, fontSize: 13, color: '#333' },

  tabRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tab: { paddingVertical: 10, paddingHorizontal: 4, marginRight: 20 },
  tabActive: { borderBottomWidth: 2, borderBottomColor: GREEN },
  tabText: { fontSize: 14, color: '#888', fontWeight: '500' },
  tabTextActive: { color: GREEN, fontWeight: '700' },

  scroll: { flex: 1, paddingHorizontal: 16 },
  sectionHead: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 12,
  },
  bodyText: { fontSize: 13, color: '#444', lineHeight: 22 },

  contactBtn: {
    marginTop: 24,
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  contactBtnText: { color: GREEN, fontSize: 14, fontWeight: '700' },
});
