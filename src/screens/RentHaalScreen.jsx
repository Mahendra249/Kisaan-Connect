import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ProductCard from '../components/ProductCard';

const GREEN = '#2d7a22';

const TABS = ['Rent', 'Sale'];

const ITEMS = [
  {
    id: '1',
    name: 'John Deere 5050E',
    image: require('../assets/Images/tractor.png'),
    rating: 4.8,
    seller: 'Punjab, India',
    price: '₹2,400',
    unit: '/ day',
    location: 'Punjab, India',
    category: 'Rent',
  },
  {
    id: '2',
    name: 'Automatic Seeder Pro',
    image: require('../assets/Images/harvester.png'),
    rating: 4.5,
    seller: 'Haryana, India',
    price: '₹850',
    unit: '/ day',
    location: 'Haryana, India',
    category: 'Rent',
  },
  {
    id: '3',
    name: 'AgriDrone X-Spray',
    image: require('../assets/Images/harvester.png'),
    rating: 4.9,
    seller: 'Maharashtra, India',
    price: '₹5,000',
    unit: '/ day',
    location: 'Maharashtra, India',
    category: 'Rent',
  },
  {
    id: '4',
    name: 'Water Pump 5HP',
    image: require('../assets/Images/waterpump.png'),
    rating: 4.3,
    seller: 'Gujarat, India',
    price: '₹400',
    unit: '/ day',
    location: 'Gujarat, India',
    category: 'Rent',
  },
  {
    id: '5',
    name: 'Mahindra 575 DI',
    image: require('../assets/Images/tractor.png'),
    rating: 4.7,
    seller: 'Rajasthan, India',
    price: '₹2.4L',
    unit: '',
    location: 'Rajasthan, India',
    category: 'Sale',
  },
  {
    id: '6',
    name: 'Combine Harvester',
    image: require('../assets/Images/harvester.png'),
    rating: 4.6,
    seller: 'UP, India',
    price: '₹18L',
    unit: '',
    location: 'Uttar Pradesh, India',
    category: 'Sale',
  },
];

const RentHaalScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Rent');
  const [favs, setFavs] = useState({});

  const toggleFav = id => setFavs(prev => ({ ...prev, [id]: !prev[id] }));

  const filtered = ITEMS.filter(i => i.category === activeTab);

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
          <MaterialCommunityIcons name="tractor" size={22} color={GREEN} />
          <Text style={styles.headerTitle}>AgriRent</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="notifications-outline" size={22} color="#111" />
        </TouchableOpacity>
      </View>

      {/* ── Search bar ── */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={17}
          color="#aaa"
          style={{ marginRight: 8 }}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search tractors, harvesters, or tools..."
          placeholderTextColor="#aaa"
        />
      </View>

      {/* ── Rent / Sale tabs ── */}
      <View style={styles.tabRow}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.tabTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Product List ── */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard
            variant="rent"
            image={item.image}
            name={item.name}
            rating={item.rating}
            seller={item.seller}
            price={item.price}
            unit={item.unit}
            location={item.location}
            actionLabel={activeTab === 'Rent' ? 'Book Now' : 'Buy Now'}
            isFav={!!favs[item.id]}
            onFav={() => toggleFav(item.id)}
            onAction={() => {}}
            onChat={() => {}}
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
  iconBtn: {
    padding: 4,
  },

  /* Search */
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 12,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },

  /* Rent / Sale tab toggle */
  tabRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 14,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
  },
  tabTextActive: {
    color: GREEN,
  },

  /* List */
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
});

export default RentHaalScreen;
