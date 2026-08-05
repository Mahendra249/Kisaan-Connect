import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GREEN = '#2d7a22';

const CATEGORIES = [
  {
    id: '1',
    label: 'Seeds',
    icon: 'seed-outline',
    color: '#E8F5E9',
    screen: 'SeedMarket',
  },
  {
    id: '2',
    label: 'Tractors',
    icon: 'tractor',
    color: '#E3F2FD',
    screen: 'RentHaal',
  },
  {
    id: '3',
    label: 'Tools',
    icon: 'hammer-screwdriver',
    color: '#FFF3E0',
    screen: 'RentHaal',
  },
  {
    id: '4',
    label: 'Irrigation',
    icon: 'water-outline',
    color: '#E0F7FA',
    screen: 'RentHaal',
  },
  {
    id: '5',
    label: 'Fertilizers',
    icon: 'flask-outline',
    color: '#F3E5F5',
    screen: 'SeedMarket',
  },
  {
    id: '6',
    label: 'Rentals',
    icon: 'hand-coin-outline',
    color: '#FBE9E7',
    screen: 'RentHaal',
  },
  {
    id: '7',
    label: 'Harvesters',
    icon: 'cog',
    color: '#E8EAF6',
    screen: 'RentHaal',
  },
  {
    id: '8',
    label: 'Drones',
    icon: 'quadcopter',
    color: '#E0F2F1',
    screen: 'RentHaal',
  },
  {
    id: '9',
    label: 'Organic',
    icon: 'leaf',
    color: '#F1F8E9',
    screen: 'SeedMarket',
  },
  {
    id: '10',
    label: 'Pesticides',
    icon: 'spray',
    color: '#FCE4EC',
    screen: 'SeedMarket',
  },
  {
    id: '11',
    label: 'Pump Sets',
    icon: 'engine-outline',
    color: '#E3F2FD',
    screen: 'RentHaal',
  },
  {
    id: '12',
    label: 'More',
    icon: 'dots-grid',
    color: '#F5F5F5',
    screen: null,
  },
];

const TRENDING = [
  { id: '1', label: 'Wheat Seeds', count: '1.2k listings' },
  { id: '2', label: 'Tractor Rent', count: '840 listings' },
  { id: '3', label: 'Drip Irrigation', count: '560 listings' },
  { id: '4', label: 'Hybrid Maize', count: '430 listings' },
];

const ExploreScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={22} color="#111" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search */}
        <TouchableOpacity
          style={styles.searchBox}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Search')}
        >
          <Ionicons name="search" size={17} color="#aaa" />
          <Text style={styles.searchPlaceholder}>
            Search crops, tools, tractors...
          </Text>
        </TouchableOpacity>

        {/* Categories grid */}
        <Text style={styles.sectionTitle}>All Categories</Text>
        <View style={styles.catGrid}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={styles.catItem}
              activeOpacity={0.8}
              onPress={() => cat.screen && navigation.navigate(cat.screen)}
            >
              <View style={[styles.catBox, { backgroundColor: cat.color }]}>
                <MaterialCommunityIcons
                  name={cat.icon}
                  size={26}
                  color={GREEN}
                />
              </View>
              <Text style={styles.catLabel}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Trending Searches */}
        <Text style={styles.sectionTitle}>Trending Now</Text>
        <View style={styles.trendingList}>
          {TRENDING.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.trendItem}
              activeOpacity={0.8}
            >
              <View style={styles.trendLeft}>
                <MaterialCommunityIcons
                  name="trending-up"
                  size={18}
                  color={GREEN}
                />
                <Text style={styles.trendLabel}>{item.label}</Text>
              </View>
              <Text style={styles.trendCount}>{item.count}</Text>
              <Ionicons name="chevron-forward" size={16} color="#bbb" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Marketplace shortcuts */}
        <Text style={styles.sectionTitle}>Marketplaces</Text>
        <View style={styles.marketRow}>
          <TouchableOpacity
            style={[styles.marketCard, { backgroundColor: '#E8F5E9' }]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('SeedMarket')}
          >
            <MaterialCommunityIcons
              name="seed-outline"
              size={32}
              color={GREEN}
            />
            <Text style={styles.marketTitle}>Seed Market</Text>
            <Text style={styles.marketSub}>Buy quality seeds</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.marketCard, { backgroundColor: '#E3F2FD' }]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('RentHaal')}
          >
            <MaterialCommunityIcons name="tractor" size={32} color="#1565C0" />
            <Text style={[styles.marketTitle, { color: '#1565C0' }]}>
              Rent / Sale
            </Text>
            <Text style={styles.marketSub}>Equipment & tools</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },

  /* Header */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111',
  },

  /* Search */
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#f4f4f4',
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 20,
    paddingHorizontal: 14,
    height: 44,
  },
  searchPlaceholder: {
    fontSize: 14,
    color: '#aaa',
  },

  /* Sections */
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  /* Category Grid */
  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    marginBottom: 24,
  },
  catItem: {
    width: '25%',
    alignItems: 'center',
    marginBottom: 18,
  },
  catBox: {
    width: 60,
    height: 60,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  catLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },

  /* Trending */
  trendingList: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 12,
    backgroundColor: '#fafafa',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  trendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    gap: 10,
  },
  trendLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  trendLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#222',
  },
  trendCount: {
    fontSize: 12,
    color: '#888',
    marginRight: 4,
  },

  /* Marketplace shortcuts */
  marketRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 8,
  },
  marketCard: {
    flex: 1,
    borderRadius: 14,
    padding: 18,
    alignItems: 'flex-start',
    gap: 6,
  },
  marketTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: GREEN,
  },
  marketSub: {
    fontSize: 12,
    color: '#666',
  },
});

export default ExploreScreen;
