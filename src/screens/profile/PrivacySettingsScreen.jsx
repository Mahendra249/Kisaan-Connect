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

const SectionLabel = ({ label }) => (
  <Text style={styles.sectionLabel}>{label}</Text>
);

const ToggleItem = ({ icon, title, subtitle, value, onToggle }) => (
  <View style={styles.rowItem}>
    <View style={styles.rowIconBox}>
      <MaterialCommunityIcons name={icon} size={20} color={GREEN} />
    </View>
    <View style={styles.rowText}>
      <Text style={styles.rowTitle}>{title}</Text>
      <Text style={styles.rowSub}>{subtitle}</Text>
    </View>
    <Switch
      value={value}
      onValueChange={onToggle}
      trackColor={{ false: '#ddd', true: GREEN }}
      thumbColor="#fff"
    />
  </View>
);

const ArrowItem = ({ icon, title, subtitle, subtitleColor }) => (
  <TouchableOpacity style={styles.rowItem} activeOpacity={0.7}>
    <View style={styles.rowIconBox}>
      <MaterialCommunityIcons name={icon} size={20} color={GREEN} />
    </View>
    <View style={styles.rowText}>
      <Text style={styles.rowTitle}>{title}</Text>
      {subtitle ? (
        <Text
          style={[styles.rowSub, subtitleColor && { color: subtitleColor }]}
        >
          {subtitle}
        </Text>
      ) : null}
    </View>
    <Ionicons name="chevron-forward" size={18} color="#bbb" />
  </TouchableOpacity>
);

export default function PrivacySettingsScreen({ navigation }) {
  const [profileVisible, setProfileVisible] = useState(true);
  const [locationSharing, setLocationSharing] = useState(false);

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
        <Text style={styles.headerTitle}>Privacy Settings</Text>
        <View style={styles.headerBrand}>
          <MaterialCommunityIcons name="sprout" size={18} color={GREEN} />
          <Text style={styles.brandText}>AgriGrow</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Intro Card */}
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>Control your data</Text>
          <Text style={styles.introBody}>
            Manage how your farm profile appears to the community and how we
            protect your information.
          </Text>
        </View>

        {/* PRIVACY & VISIBILITY */}
        <SectionLabel label="PRIVACY & VISIBILITY" />
        <View style={styles.card}>
          <ToggleItem
            icon="eye-outline"
            title="Profile Visibility"
            subtitle="Make your profile public to the community"
            value={profileVisible}
            onToggle={() => setProfileVisible(v => !v)}
          />
          <View style={styles.divider} />
          <ToggleItem
            icon="map-marker-outline"
            title="Location Sharing"
            subtitle="Show precise location on the harvest map"
            value={locationSharing}
            onToggle={() => setLocationSharing(v => !v)}
          />
          <View style={styles.divider} />
          <ArrowItem
            icon="chart-bar"
            title="Data Usage Preferences"
            subtitle="Manage how we use your farming data"
          />
        </View>

        {/* ACCOUNT SECURITY */}
        <SectionLabel label="ACCOUNT SECURITY" />
        <View style={styles.card}>
          <ArrowItem
            icon="lock-outline"
            title="Password Change"
            subtitle="Last changed 3 months ago"
          />
          <View style={styles.divider} />
          <ArrowItem
            icon="cellphone-key"
            title="Two-Factor Authentication"
            subtitle="● Currently Off"
            subtitleColor="#e53935"
          />
        </View>

        {/* Delete account */}
        <View style={styles.dangerCard}>
          <Text style={styles.dangerText}>
            Deleting your account is permanent and cannot be undone.
          </Text>
          <TouchableOpacity style={styles.deleteBtn}>
            <Text style={styles.deleteBtnText}>Delete My Account</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: BG,
    gap: 8,
  },
  backBtn: { padding: 4 },
  headerTitle: { flex: 1, fontSize: 17, fontWeight: '700', color: '#111' },
  headerBrand: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  brandText: { fontSize: 14, fontWeight: '700', color: GREEN },

  introCard: {
    margin: 16,
    marginBottom: 8,
    backgroundColor: '#EDF7ED',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#c8e6c9',
  },
  introTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: GREEN,
    marginBottom: 6,
  },
  introBody: { fontSize: 13, color: '#555', lineHeight: 19 },

  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#888',
    letterSpacing: 0.8,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 1,
  },
  divider: { height: 1, backgroundColor: '#f0f0f0', marginLeft: 64 },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  rowIconBox: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#EDF7ED',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowText: { flex: 1 },
  rowTitle: { fontSize: 14, fontWeight: '600', color: '#111' },
  rowSub: { fontSize: 12, color: '#888', marginTop: 2 },

  dangerCard: {
    margin: 16,
    marginTop: 24,
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },
  dangerText: {
    fontSize: 13,
    color: '#e53935',
    textAlign: 'center',
    marginBottom: 14,
  },
  deleteBtn: {
    borderWidth: 1.5,
    borderColor: '#e53935',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  deleteBtnText: { color: '#e53935', fontSize: 14, fontWeight: '700' },
});
