import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GREEN = '#2d7a22';
const BG = '#f5f5f0';

const SettingsRow = ({ icon, label, onPress, labelColor, iconColor }) => (
  <TouchableOpacity
    style={styles.settingsRow}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Ionicons
      name={icon}
      size={20}
      color={iconColor || '#555'}
      style={{ marginRight: 14 }}
    />
    <Text style={[styles.settingsLabel, labelColor && { color: labelColor }]}>
      {label}
    </Text>
    <Ionicons name="chevron-forward" size={18} color="#bbb" />
  </TouchableOpacity>
);

export default function SettingsScreen({ navigation }) {
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    setShowLogout(false);
    // Navigate back to login
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerBrand}>
          <MaterialCommunityIcons name="sprout" size={20} color={GREEN} />
          <Text style={styles.brandText}>AgriGrow</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={22} color="#111" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Settings</Text>

        {/* Profile row */}
        <View style={styles.card}>
          <TouchableOpacity style={styles.profileRow} activeOpacity={0.8}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>S</Text>
            </View>
            <View style={styles.profileText}>
              <Text style={styles.profileName}>Samuel Green</Text>
              <Text style={styles.profileEmail}>samuel.agrigrow@farm.com</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#bbb" />
          </TouchableOpacity>
        </View>

        {/* Menu */}
        <View style={[styles.card, { marginTop: 12 }]}>
          <SettingsRow
            icon="person-circle-outline"
            label="Account Details"
            onPress={() => {}}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="notifications-outline"
            label="Notifications"
            onPress={() => navigation.navigate('Notifications')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="globe-outline"
            label="Security"
            onPress={() => navigation.navigate('PrivacySettings')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="log-out-outline"
            label="Logout"
            onPress={() => setShowLogout(true)}
            labelColor="#e53935"
            iconColor="#e53935"
          />
        </View>
      </ScrollView>

      {/* Logout bottom sheet */}
      <Modal
        visible={showLogout}
        transparent
        animationType="slide"
        onRequestClose={() => setShowLogout(false)}
      >
        <TouchableOpacity
          style={styles.sheetBackdrop}
          activeOpacity={1}
          onPress={() => setShowLogout(false)}
        />
        <View style={styles.sheet}>
          <View style={styles.sheetHandle} />
          {/* Icon */}
          <View style={styles.logoutIconCircle}>
            <Ionicons name="log-out-outline" size={28} color="#e53935" />
          </View>
          <Text style={styles.sheetTitle}>Logout?</Text>
          <Text style={styles.sheetBody}>
            Are you sure you want to log out of your AgriGrow account?
          </Text>
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={handleLogout}
            activeOpacity={0.85}
          >
            <Text style={styles.logoutBtnText}>Logout</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => setShowLogout(false)}
            activeOpacity={0.75}
          >
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: BG,
  },
  headerBrand: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  brandText: { fontSize: 17, fontWeight: '700', color: '#111' },
  pageTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 1,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#8BC34A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  profileText: { flex: 1 },
  profileName: { fontSize: 15, fontWeight: '700', color: '#111' },
  profileEmail: { fontSize: 12, color: '#888', marginTop: 2 },

  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  settingsLabel: { flex: 1, fontSize: 15, fontWeight: '500', color: '#111' },
  divider: { height: 1, backgroundColor: '#f0f0f0', marginLeft: 52 },

  /* Bottom Sheet */
  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingBottom: 36,
    paddingTop: 12,
    alignItems: 'center',
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ddd',
    marginBottom: 20,
  },
  logoutIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFEBEE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111',
    marginBottom: 8,
  },
  sheetBody: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
  },
  logoutBtn: {
    backgroundColor: '#C62828',
    borderRadius: 30,
    paddingVertical: 16,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoutBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  cancelBtn: {
    borderWidth: 1.5,
    borderColor: '#ddd',
    borderRadius: 30,
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
  },
  cancelBtnText: { color: '#333', fontSize: 16, fontWeight: '600' },
});
