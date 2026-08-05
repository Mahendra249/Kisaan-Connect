import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GREEN = '#2d7a22';
const BG = '#f5f5f0';

const STATUS_TABS = ['All (12)', 'Active (8)', 'Sold (3)', 'Pending'];

const LISTINGS = [
  {
    id: '1',
    name: 'Sonalika Tiger DI 65',
    price: '₹7,45,000',
    image: require('../../assets/Images/tractor.png'),
    views: 842,
    leads: 12,
    time: '2d ago',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Pioneer Hybrid 3396 (50kg)',
    price: '₹3,200',
    image: require('../../assets/Images/seeds.png'),
    views: 156,
    leads: 3,
    time: '5h ago',
    status: 'Pending',
  },
  {
    id: '3',
    name: 'Kirloskar 5HP Pump',
    price: '₹12,500',
    image: require('../../assets/Images/waterpump.png'),
    views: 1204,
    leads: null,
    time: null,
    status: 'Sold',
    soldTo: 'Karan S.',
  },
  {
    id: '4',
    name: 'John Deere W70',
    price: '₹18,20,000',
    image: require('../../assets/Images/harvester.png'),
    views: 2110,
    leads: 24,
    time: '1w ago',
    status: 'Active',
  },
];

const statusColor = s =>
  s === 'Active' ? GREEN : s === 'Pending' ? '#F59E0B' : '#888';

const ListingCard = ({ item }) => {
  const isSold = item.status === 'Sold';
  return (
    <View style={styles.card}>
      {/* Image */}
      <View style={styles.imageBox}>
        <Image source={item.image} style={styles.cardImage} />
        {!isSold && (
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusColor(item.status) },
            ]}
          >
            <Text style={styles.statusBadgeText}>{item.status}</Text>
          </View>
        )}
        {isSold && (
          <View style={styles.soldOverlay}>
            <Text style={styles.soldText}>SOLD</Text>
          </View>
        )}
      </View>

      {/* Info */}
      <View style={styles.infoRow}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardPrice}>{item.price}</Text>
      </View>

      {/* Meta */}
      {!isSold ? (
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="eye-outline" size={13} color="#888" />
            <Text style={styles.metaText}>{item.views}</Text>
          </View>
          <View style={styles.metaItem}>
            <MaterialCommunityIcons
              name="account-group-outline"
              size={13}
              color="#888"
            />
            <Text style={styles.metaText}>{item.leads} Leads</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="calendar-outline" size={13} color="#888" />
            <Text style={styles.metaText}>{item.time}</Text>
          </View>
        </View>
      ) : (
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="eye-outline" size={13} color="#888" />
            <Text style={styles.metaText}>{item.views}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="checkmark-circle-outline" size={13} color={GREEN} />
            <Text style={[styles.metaText, { color: GREEN }]}>
              Sold to {item.soldTo}
            </Text>
          </View>
        </View>
      )}

      {/* Actions */}
      <View style={styles.actionsRow}>
        {isSold ? (
          <TouchableOpacity style={styles.viewDetailsBtn}>
            <Ionicons name="eye-outline" size={15} color="#555" />
            <Text style={styles.viewDetailsText}>View Details</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity style={styles.editBtn}>
              <MaterialCommunityIcons
                name="pencil-outline"
                size={15}
                color="#555"
              />
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.markSoldBtn}>
              <Ionicons
                name="checkmark-circle-outline"
                size={15}
                color="#fff"
              />
              <Text style={styles.markSoldText}>Mark Sold</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};

export default function MyListingsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerSmall}>agriculture</Text>
          <Text style={styles.headerBrand}> AgriGrow</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={22} color="#111" />
        </TouchableOpacity>
      </View>

      {/* Title + stats */}
      <View style={styles.titleBox}>
        <Text style={styles.pageTitle}>My Listings</Text>
        <Text style={styles.pageSub}>
          Manage your active advertisements and sales.
        </Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Ionicons name="eye-outline" size={16} color={GREEN} />
            <View style={{ marginLeft: 6 }}>
              <Text style={styles.statNum}>2.4k</Text>
              <Text style={styles.statLbl}>Total Views</Text>
            </View>
          </View>
          <View style={styles.statBox}>
            <MaterialCommunityIcons
              name="trending-up"
              size={16}
              color={GREEN}
            />
            <View style={{ marginLeft: 6 }}>
              <Text style={styles.statNum}>48</Text>
              <Text style={styles.statLbl}>Interest</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Status tabs */}
      <View style={styles.tabsRow}>
        {STATUS_TABS.map((t, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.tabChip, activeTab === i && styles.tabChipActive]}
            onPress={() => setActiveTab(i)}
          >
            <Text
              style={[
                styles.tabChipText,
                activeTab === i && styles.tabChipTextActive,
              ]}
            >
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={LISTINGS}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <ListingCard item={item} />}
      />

      {/* FAB */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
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
  headerLeft: { flexDirection: 'row', alignItems: 'baseline' },
  headerSmall: { fontSize: 12, color: '#888', fontStyle: 'italic' },
  headerBrand: { fontSize: 18, fontWeight: '800', color: '#111' },

  titleBox: { paddingHorizontal: 16, paddingBottom: 12 },
  pageTitle: { fontSize: 20, fontWeight: '700', color: '#111' },
  pageSub: { fontSize: 13, color: '#666', marginTop: 2, marginBottom: 12 },
  statsRow: { flexDirection: 'row', gap: 12 },
  statBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    elevation: 1,
  },
  statNum: { fontSize: 16, fontWeight: '700', color: '#111' },
  statLbl: { fontSize: 11, color: '#888', marginTop: 1 },

  tabsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 12,
  },
  tabChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  tabChipActive: { backgroundColor: GREEN, borderColor: GREEN },
  tabChipText: { fontSize: 12, color: '#555', fontWeight: '500' },
  tabChipTextActive: { color: '#fff', fontWeight: '700' },

  list: { paddingHorizontal: 16, paddingBottom: 100 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
  },
  imageBox: { position: 'relative' },
  cardImage: { width: '100%', height: 180, resizeMode: 'cover' },
  statusBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusBadgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  soldOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  soldText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 4,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 6,
  },
  cardName: { fontSize: 15, fontWeight: '700', color: '#111', flex: 1 },
  cardPrice: { fontSize: 15, fontWeight: '700', color: '#111' },
  metaRow: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingBottom: 12,
    gap: 14,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 12, color: '#888' },

  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  editBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: 10,
  },
  editBtnText: { fontSize: 13, fontWeight: '600', color: '#555' },
  markSoldBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: GREEN,
    borderRadius: 8,
    paddingVertical: 10,
  },
  markSoldText: { fontSize: 13, fontWeight: '700', color: '#fff' },
  viewDetailsBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: 10,
  },
  viewDetailsText: { fontSize: 13, fontWeight: '600', color: '#555' },

  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: GREEN,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
});
