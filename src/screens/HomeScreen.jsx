import React from 'react';
import {
  View,
  ScrollView,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.42;
const BANNER_WIDTH = width * 0.72;

const HomeScreen = ({ navigation }) => {
  const categories = [
    { id: '1', name: 'Seeds', icon: 'seed-outline' },
    { id: '2', name: 'Tractors', icon: 'tractor' },
    { id: '3', name: 'Tools', icon: 'hammer-screwdriver' },
    { id: '4', name: 'Irrigation', icon: 'water-outline' },
    { id: '5', name: 'Fertilizers', icon: 'flask-outline' },
    { id: '6', name: 'Rentals', icon: 'hand-coin-outline' },
  ];

  const banners = [
    {
      id: '1',
      title: 'SEEED\nSALE',
      subtitle: 'Monsoon Seed Sale',
      desc: 'Up to 30% off on all seeds',
      image: require('../assets/Images/seeds.png'),
      bg: '#2d5016',
      screen: 'SeedMarket',
    },
    {
      id: '2',
      title: 'RENT\nNOW',
      subtitle: 'Rent a Tractor',
      desc: 'Flexible rental plans',
      image: require('../assets/Images/tractor.png'),
      bg: '#1a3a6e',
      screen: 'RentHaal',
    },
  ];

  const assetsNearYou = [
    {
      id: '1',
      name: 'Iron Plow',
      image: require('../assets/Images/tractor.png'),
      price: '₹15,000',
      distance: '5 km away',
    },
    {
      id: '2',
      name: 'Water Pump',
      image: require('../assets/Images/waterpump.png'),
      price: '₹8,500',
      distance: '8 km away',
    },
    {
      id: '3',
      name: 'Mini Tiller',
      image: require('../assets/Images/harvester.png'),
      price: '₹12,000',
      distance: '12 km away',
    },
  ];

  const popularSeeds = [
    {
      id: '1',
      name: 'Hybrid Wheat',
      image: require('../assets/Images/seeds.png'),
      price: '₹1,200 / 10kg',
      seller: 'Varsho Agro',
    },
    {
      id: '2',
      name: 'Maize Seeds',
      image: require('../assets/Images/seeds.png'),
      price: '₹950 / 5kg',
      seller: 'Kisan Seeds',
    },
    {
      id: '3',
      name: 'Tomato Seeds',
      image: require('../assets/Images/seeds.png'),
      price: '₹300 / kg',
      seller: 'Green Farm',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Ionicons name="location-sharp" size={18} color="#2d5016" />
            <Text style={styles.headerLocation}>Pune, Maharashtra</Text>
            <Ionicons name="chevron-down" size={14} color="#333" />
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Ionicons name="notifications-outline" size={22} color="#333" />
          </TouchableOpacity>
        </View>

        {/* ── Search Bar (tappable — opens Search screen) ── */}
        <TouchableOpacity
          style={styles.searchBarContainer}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Search')}
        >
          <Ionicons
            name="search"
            size={18}
            color="#aaa"
            style={styles.searchIcon}
          />
          <Text style={styles.searchPlaceholder}>
            Search for crops, tools, tractors...
          </Text>
        </TouchableOpacity>

        {/* ── Banner Carousel ── */}
        <FlatList
          horizontal
          data={banners}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          snapToInterval={BANNER_WIDTH + 12}
          decelerationRate="fast"
          contentContainerStyle={styles.bannerList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.bannerCard, { backgroundColor: item.bg }]}
              activeOpacity={0.9}
              onPress={() => item.screen && navigation.navigate(item.screen)}
            >
              <View style={styles.bannerTextBlock}>
                <Text style={styles.bannerBig}>{item.title}</Text>
              </View>
              <Image source={item.image} style={styles.bannerImage} />
            </TouchableOpacity>
          )}
        />

        {/* Banner Subtitles row */}
        <View style={styles.bannerSubRow}>
          {banners.map(b => (
            <View key={b.id} style={styles.bannerSubItem}>
              <Text style={styles.bannerSubTitle}>{b.subtitle}</Text>
              <Text style={styles.bannerSubDesc}>{b.desc}</Text>
            </View>
          ))}
        </View>

        {/* ── Browse by Category ── */}
        <Text style={styles.sectionTitle}>Browse by Category</Text>
        <View style={styles.categoryGrid}>
          {categories.map(cat => (
            <TouchableOpacity key={cat.id} style={styles.catItem}>
              <View style={styles.catIconBox}>
                <MaterialCommunityIcons
                  name={cat.icon}
                  size={28}
                  color="#2d5016"
                />
              </View>
              <Text style={styles.catLabel}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Assets Near You ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Assets Near You</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          horizontal
          data={assetsNearYou}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.assetList}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.assetCard} activeOpacity={0.85}>
              <Image source={item.image} style={styles.assetImage} />
              <Text style={styles.assetName}>{item.name}</Text>
              <Text style={styles.assetPrice}>{item.price}</Text>
              <Text style={styles.assetDist}>{item.distance}</Text>
            </TouchableOpacity>
          )}
        />

        {/* ── Popular Seeds ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Seeds</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          horizontal
          data={popularSeeds}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.assetList}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.seedCard} activeOpacity={0.85}>
              <Image source={item.image} style={styles.seedImage} />
              <Text style={styles.seedName}>{item.name}</Text>
              <Text style={styles.seedPrice}>{item.price}</Text>
              <Text style={styles.seedSeller}>{item.seller}</Text>
            </TouchableOpacity>
          )}
        />

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 16,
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  headerLocation: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111',
    marginLeft: 2,
    marginRight: 2,
  },
  bellBtn: {
    padding: 4,
  },

  /* Search */
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
    borderRadius: 10,
    marginHorizontal: 16,
    paddingHorizontal: 12,
    marginBottom: 16,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 14,
    color: '#aaa',
  },

  /* Banners */
  bannerList: {
    paddingLeft: 16,
    paddingRight: 4,
  },
  bannerCard: {
    width: BANNER_WIDTH,
    height: 160,
    borderRadius: 14,
    marginRight: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 20,
  },
  bannerTextBlock: {
    flex: 1,
  },
  bannerBig: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 2,
    lineHeight: 34,
  },
  bannerImage: {
    width: 110,
    height: 110,
    resizeMode: 'cover',
    borderRadius: 8,
    marginRight: 10,
  },
  bannerSubRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 10,
    marginBottom: 20,
    gap: 12,
  },
  bannerSubItem: {
    width: BANNER_WIDTH,
  },
  bannerSubTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111',
  },
  bannerSubDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 1,
  },

  /* Categories */
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  seeAll: {
    fontSize: 13,
    color: '#2d5016',
    fontWeight: '600',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    marginBottom: 24,
  },
  catItem: {
    width: '33.33%',
    alignItems: 'center',
    marginBottom: 20,
  },
  catIconBox: {
    width: 68,
    height: 68,
    borderRadius: 14,
    backgroundColor: '#EDF7ED',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  catLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#222',
  },

  /* Assets Near You */
  assetList: {
    paddingLeft: 16,
    paddingRight: 4,
    marginBottom: 24,
  },
  assetCard: {
    width: CARD_WIDTH,
    marginRight: 12,
  },
  assetImage: {
    width: '100%',
    height: CARD_WIDTH * 0.75,
    borderRadius: 12,
    resizeMode: 'cover',
    backgroundColor: '#eee',
    marginBottom: 8,
  },
  assetName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
  },
  assetPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2d5016',
    marginTop: 2,
  },
  assetDist: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },

  /* Popular Seeds */
  seedCard: {
    width: CARD_WIDTH,
    marginRight: 12,
  },
  seedImage: {
    width: '100%',
    height: CARD_WIDTH * 0.75,
    borderRadius: 12,
    resizeMode: 'cover',
    backgroundColor: '#222',
    marginBottom: 8,
  },
  seedName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
  },
  seedPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2d5016',
    marginTop: 2,
  },
  seedSeller: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
});

export default HomeScreen;
