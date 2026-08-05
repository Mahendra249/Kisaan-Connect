import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GREEN = '#2d7a22';
const BG = '#f5f5f0';

const SectionLabel = ({ icon, label }) => (
  <View style={styles.sectionLabelRow}>
    <MaterialCommunityIcons
      name={icon}
      size={15}
      color="#888"
      style={{ marginRight: 6 }}
    />
    <Text style={styles.sectionLabelText}>{label}</Text>
  </View>
);

const ToggleRow = ({ icon, title, subtitle, value, onToggle }) => (
  <View style={styles.toggleRow}>
    <View style={styles.toggleIconBox}>
      <Ionicons name={icon} size={20} color={GREEN} />
    </View>
    <View style={styles.toggleText}>
      <Text style={styles.toggleTitle}>{title}</Text>
      <Text style={styles.toggleSub}>{subtitle}</Text>
    </View>
    <Switch
      value={value}
      onValueChange={onToggle}
      trackColor={{ false: '#ddd', true: GREEN }}
      thumbColor="#fff"
    />
  </View>
);

const CheckRow = ({ label, checked, onToggle }) => (
  <TouchableOpacity
    style={styles.checkRow}
    onPress={onToggle}
    activeOpacity={0.7}
  >
    <Text style={styles.checkLabel}>{label}</Text>
    <TouchableOpacity
      onPress={onToggle}
      style={[styles.checkbox, checked && styles.checkboxActive]}
    >
      {checked && <Ionicons name="checkmark" size={14} color="#fff" />}
    </TouchableOpacity>
  </TouchableOpacity>
);

export default function NotificationsScreen({ navigation }) {
  const [push, setPush] = useState(true);
  const [sms, setSms] = useState(false);
  const [email, setEmail] = useState(true);
  const [newListings, setNewListings] = useState(true);
  const [priceDrops, setPriceDrops] = useState(true);
  const [bidding, setBidding] = useState(false);
  const [rentalStatus, setRentalStatus] = useState(true);
  const [payment, setPayment] = useState(true);
  const [pickup, setPickup] = useState(true);
  const [newFeatures, setNewFeatures] = useState(false);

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
        <View style={styles.headerBrand}>
          <MaterialCommunityIcons name="sprout" size={20} color={GREEN} />
          <Text style={styles.brandText}>AgriGrow</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={22} color="#111" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.pageTitleBox}>
          <Text style={styles.pageTitle}>Notifications</Text>
          <Text style={styles.pageSub}>
            Manage how you receive alerts and stay updated with your farm
            operations.
          </Text>
        </View>

        {/* CHANNELS */}
        <SectionLabel icon="bell-outline" label="CHANNELS" />
        <View style={styles.card}>
          <ToggleRow
            icon="notifications-outline"
            title="Push Notifications"
            subtitle="Instant alerts on your device"
            value={push}
            onToggle={() => setPush(v => !v)}
          />
          <View style={styles.divider} />
          <ToggleRow
            icon="chatbubble-outline"
            title="SMS Alerts"
            subtitle="Standard text message rates apply"
            value={sms}
            onToggle={() => setSms(v => !v)}
          />
          <View style={styles.divider} />
          <ToggleRow
            icon="mail-outline"
            title="Email Updates"
            subtitle="Weekly digests and reports"
            value={email}
            onToggle={() => setEmail(v => !v)}
          />
        </View>

        {/* MARKETPLACE ALERTS */}
        <SectionLabel icon="storefront-outline" label="MARKETPLACE ALERTS" />
        <View style={styles.card}>
          <CheckRow
            label="New listings in your area"
            checked={newListings}
            onToggle={() => setNewListings(v => !v)}
          />
          <View style={styles.divider} />
          <CheckRow
            label="Price drops on watched items"
            checked={priceDrops}
            onToggle={() => setPriceDrops(v => !v)}
          />
          <View style={styles.divider} />
          <CheckRow
            label="Bidding updates"
            checked={bidding}
            onToggle={() => setBidding(v => !v)}
          />
        </View>

        {/* ORDER & RENTALS */}
        <SectionLabel icon="cube-outline" label="ORDER & RENTALS" />
        <View style={styles.card}>
          <CheckRow
            label="Rental status changes"
            checked={rentalStatus}
            onToggle={() => setRentalStatus(v => !v)}
          />
          <View style={styles.divider} />
          <CheckRow
            label="Payment confirmations"
            checked={payment}
            onToggle={() => setPayment(v => !v)}
          />
          <View style={styles.divider} />
          <CheckRow
            label="Pickup/Delivery reminders"
            checked={pickup}
            onToggle={() => setPickup(v => !v)}
          />
        </View>

        {/* APP ANNOUNCEMENTS */}
        <SectionLabel icon="megaphone-outline" label="APP ANNOUNCEMENTS" />
        <View style={styles.card}>
          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleTitle}>New Feature Releases</Text>
              <Text style={styles.toggleSub}>
                Get notified when we add new tools
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setNewFeatures(v => !v)}
              style={[styles.checkbox, newFeatures && styles.checkboxActive]}
            >
              {newFeatures && (
                <Ionicons name="checkmark" size={14} color="#fff" />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Save */}
        <TouchableOpacity style={styles.saveBtn} activeOpacity={0.85}>
          <Text style={styles.saveBtnText}>Save Preferences</Text>
        </TouchableOpacity>
        <Text style={styles.saveNote}>
          Changes will take effect within 24 hours.
        </Text>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: BG,
  },
  backBtn: { padding: 4 },
  headerBrand: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  brandText: { fontSize: 17, fontWeight: '700', color: '#111' },
  scroll: { flex: 1 },
  pageTitleBox: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 16 },
  pageTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
  },
  pageSub: { fontSize: 13, color: '#666', lineHeight: 19 },
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  sectionLabelText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888',
    letterSpacing: 0.8,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 1,
  },
  divider: { height: 1, backgroundColor: '#f0f0f0', marginLeft: 16 },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  toggleIconBox: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#EDF7ED',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleText: { flex: 1 },
  toggleTitle: { fontSize: 14, fontWeight: '600', color: '#111' },
  toggleSub: { fontSize: 12, color: '#888', marginTop: 2 },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 15,
  },
  checkLabel: { fontSize: 14, color: '#111', flex: 1 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxActive: { backgroundColor: GREEN, borderColor: GREEN },
  saveBtn: {
    backgroundColor: GREEN,
    marginHorizontal: 16,
    marginTop: 24,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  saveNote: { textAlign: 'center', fontSize: 12, color: '#888', marginTop: 10 },
});
