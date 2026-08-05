import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ProductCard from '../components/ProductCard';

const GREEN = '#2d7a22';

const FILTERS = ['Wheat', 'Rice', 'Maize', 'Prices', 'Organic'];

const SEEDS = [
  {
    id: '1',
    name: 'Sharbati Gold Wheat Seeds',
    image: require('../assets/Images/seeds.png'),
    rating: 4.8,
    seller: 'Premium Seeds Ltd.',
    price: '₹1,450',
    unit: '/ 10kg',
    location: 'Indore, MP',
  },
  {
    id: '2',
    name: 'Hybrid Basmati Rice 1121',
    image: require('../assets/Images/seeds.png'),
    rating: 4.6,
    seller: 'GreenField Organics',
    price: '₹2,100',
    unit: '/ 10kg',
    location: 'Karnal, Haryana',
  },
  {
    id: '3',
    name: 'Pioneer Hybrid Maize P33',
    image: require('../assets/Images/seeds.png'),
    rating: 4.9,
    seller: 'AgriCore Systems',
    price: '₹1,800',
    unit: '/ 10kg',
    location: 'Pune, MH',
  },
  {
    id: '4',
    name: 'Local Desi Wheat Variety',
    image: require('../assets/Images/seeds.png'),
    rating: 4.7,
    seller: 'Farmer Direct Co-op',
    price: '₹1,150',
    unit: '/ 10kg',
    location: 'Bhopal, MP',
  },
  {
    id: '5',
    name: 'Sona Masoori Rice Seeds',
    image: require('../assets/Images/seeds.png'),
    rating: 4.5,
    seller: 'South Agro Seeds',
    price: '₹1,350',
    unit: '/ 10kg',
    location: 'Hyderabad, TS',
  },
];

const SeedMarketScreen = ({ navigation }) => {
  const [activeFilter, setActiveFilter] = useState('Wheat');
  const [favs, setFavs] = useState({});

  const toggleFav = id => setFavs(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <SafeAreaView style={styles.safe}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <View style={styles.headerTitleRow}>
          <MaterialCommunityIcons name="seed-outline" size={22} color={GREEN} />
          <Text style={styles.headerTitle}>Seeds</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="search-outline" size={22} color="#111" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={22} color="#111" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Filter chips ── */}
      <View style={styles.filterRow}>
        <TouchableOpacity style={styles.filterIconBtn}>
          <MaterialCommunityIcons name="tune-variant" size={16} color={GREEN} />
          <Text style={styles.filterIconText}>Filters</Text>
        </TouchableOpacity>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {FILTERS.map(f => (
            <TouchableOpacity
              key={f}
              style={[styles.chip, activeFilter === f && styles.chipActive]}
              onPress={() => setActiveFilter(f)}
            >
              <Text
                style={[
                  styles.chipText,
                  activeFilter === f && styles.chipTextActive,
                ]}
              >
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Market Trend Banner ── */}
      <View style={styles.trendBanner}>
        <View>
          <Text style={styles.trendLabel}>MARKET TREND</Text>
          <Text style={styles.trendValue}>Wheat prices up 5.2%</Text>
        </View>
        <MaterialCommunityIcons name="trending-up" size={26} color={GREEN} />
      </View>

      {/* ── Product List ── */}
      <FlatList
        data={SEEDS}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard
            variant="seed"
            image={item.image}
            name={item.name}
            rating={item.rating}
            seller={item.seller}
            price={item.price}
            unit={item.unit}
            location={item.location}
            actionLabel="Add to Cart"
            isFav={!!favs[item.id]}
            onFav={() => toggleFav(item.id)}
            onAction={() => {}}
          />
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backBtn: {
    padding: 4,
    marginRight: 8,
  },
  headerTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 4,
  },
  iconBtn: {
    padding: 4,
  },

  /* Filters */
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    gap: 10,
  },
  filterIconBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  filterIconText: {
    fontSize: 13,
    fontWeight: '600',
    color: GREEN,
  },
  filterScroll: {
    gap: 8,
    paddingRight: 16,
  },
  chip: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#f0f0f0',
  },
  chipActive: {
    backgroundColor: '#E8F5E9',
    borderWidth: 1,
    borderColor: GREEN,
  },
  chipText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '500',
  },
  chipTextActive: {
    color: GREEN,
    fontWeight: '700',
  },

  /* Trend banner */
  trendBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: GREEN,
    elevation: 1,
  },
  trendLabel: {
    fontSize: 11,
    color: '#888',
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  trendValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
  },

  /* List */
  list: {
    padding: 16,
    paddingTop: 12,
  },
});

export default SeedMarketScreen;
