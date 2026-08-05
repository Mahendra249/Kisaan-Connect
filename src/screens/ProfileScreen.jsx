import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GREEN = '#2d7a22';
const BG = '#f5f5f0';

const MENU = [
  {
    id: '1',
    icon: 'heart-outline',
    label: 'My Favorites',
    iconBg: '#FFF0F0',
    iconColor: '#e53935',
    screen: null,
  },
  {
    id: '2',
    icon: 'document-text-outline',
    label: 'My Listings',
    iconBg: '#E3F2FD',
    iconColor: '#1565C0',
    screen: 'MyListings',
  },
  {
    id: '3',
    icon: 'repeat-outline',
    label: 'My Rentals',
    iconBg: '#E8F5E9',
    iconColor: GREEN,
    screen: null,
  },
  {
    id: '4',
    icon: 'wallet-outline',
    label: 'Payment Methods',
    iconBg: '#FFF8E1',
    iconColor: '#F59E0B',
    screen: null,
  },
  {
    id: '5',
    icon: 'settings-outline',
    label: 'Settings',
    iconBg: '#F3E5F5',
    iconColor: '#7B1FA2',
    screen: 'Settings',
  },
  {
    id: '6',
    icon: 'help-circle-outline',
    label: 'Help & Support',
    iconBg: '#E8F5E9',
    iconColor: GREEN,
    screen: 'HelpSupport',
  },
  {
    id: '7',
    icon: 'shield-checkmark-outline',
    label: 'Privacy & Settings',
    iconBg: '#E0F7FA',
    iconColor: '#00838F',
    screen: 'PrivacySettings',
  },
  {
    id: '8',
    icon: 'information-circle-outline',
    label: 'About AgriGrow',
    iconBg: '#F1F8E9',
    iconColor: GREEN,
    screen: 'About',
  },
  {
    id: '9',
    icon: 'document-outline',
    label: 'Legal',
    iconBg: '#FFF3E0',
    iconColor: '#E65100',
    screen: 'Legal',
  },
];

export default function ProfileScreen({ navigation }) {
  const profile = {
    name: 'Samuel Green',
    email: 'samuel.agrigrow@farm.com',
    location: 'Rampur Village',
    rating: 4.8,
    reviews: 124,
    rentals: 12,
    transactions: 45,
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
        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{profile.name[0]}</Text>
          </View>
          <Text style={styles.profileName}>{profile.name}</Text>
          <Text style={styles.profileEmail}>{profile.email}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color="#888" />
            <Text style={styles.locationText}>{profile.location}</Text>
          </View>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text style={styles.ratingNum}>{profile.rating}</Text>
            <Text style={styles.ratingCount}>({profile.reviews} reviews)</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{profile.rentals}</Text>
            <Text style={styles.statLbl}>Rentals</Text>
          </View>
          <View style={[styles.statBox, styles.statBoxBorder]}>
            <Text style={styles.statNum}>{profile.transactions}</Text>
            <Text style={styles.statLbl}>Transactions</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statNum, { color: GREEN }]}>Active</Text>
            <Text style={styles.statLbl}>Status</Text>
          </View>
        </View>

        {/* Edit profile */}
        <TouchableOpacity style={styles.editBtn}>
          <MaterialCommunityIcons
            name="pencil-outline"
            size={18}
            color="#fff"
          />
          <Text style={styles.editBtnText}>Edit Profile</Text>
        </TouchableOpacity>

        {/* Menu */}
        <View style={styles.menuSection}>
          {MENU.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              activeOpacity={0.75}
              onPress={() => item.screen && navigation.navigate(item.screen)}
            >
              <View
                style={[styles.menuIconBox, { backgroundColor: item.iconBg }]}
              >
                <Ionicons name={item.icon} size={20} color={item.iconColor} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color="#bbb" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.navigate('Settings')}
        >
          <Ionicons name="log-out-outline" size={18} color="#e53935" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>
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
  },
  headerBrand: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  brandText: { fontSize: 17, fontWeight: '700', color: '#111' },

  profileCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 1,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#8BC34A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: '700' },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 2,
  },
  profileEmail: { fontSize: 13, color: '#888', marginBottom: 6 },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginBottom: 8,
  },
  locationText: { fontSize: 12, color: '#888' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingNum: { fontSize: 13, fontWeight: '700', color: '#111' },
  ratingCount: { fontSize: 12, color: '#888' },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
  },
  statBox: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  statBoxBorder: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#f0f0f0',
  },
  statNum: { fontSize: 18, fontWeight: '700', color: '#111' },
  statLbl: { fontSize: 11, color: '#888', marginTop: 2 },

  editBtn: {
    backgroundColor: GREEN,
    marginHorizontal: 16,
    borderRadius: 10,
    marginBottom: 20,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  editBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },

  menuSection: { paddingHorizontal: 16, gap: 8 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    elevation: 1,
  },
  menuIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuLabel: { flex: 1, fontSize: 14, fontWeight: '500', color: '#111' },

  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: '#FFCDD2',
  },
  logoutText: { fontSize: 15, fontWeight: '700', color: '#e53935' },
});
