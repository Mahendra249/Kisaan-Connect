import React from 'react';
import {
  View,
  ScrollView,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  FlatList,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const HomeScreen = () => {
  const categories = [
    { id: '1', name: 'Tractor', icon: 'tractor', color: '#FFE4CC' },
    { id: '2', name: 'Seeds', icon: 'leaf', color: '#CCF0E0' },
    { id: '3', name: 'Tools', icon: 'hammer-wrench', color: '#CCE5FF' },
    { id: '4', name: 'Machines', icon: 'gear', color: '#F0CCF5' },
    { id: '5', name: 'Trolley', icon: 'cart', color: '#FFE8CC' },
    { id: '6', name: 'Extras', icon: 'sliders-h', color: '#CCF0E8' },
    { id: '7', name: 'Rent', icon: 'calendar', color: '#FFE0E8' },
    { id: '8', name: 'Bio', icon: 'leaf', color: '#D4F5E0' },
  ];

  const nearbyListings = [
    {
      id: '1',
      name: 'Mahindra 575 DI',
      image: require('../assets/Images/tractor.png'),
      price: '₹2.4L',
      distance: '4 km away',
      village: 'Village: Rampur',
      verified: true,
    },
    {
      id: '2',
      name: 'Hybrid Seeds',
      image: require('../assets/Images/seeds.png'),
      price: '₹500/kg',
      distance: '2.5 km away',
      village: 'Village: Dhanpur',
      verified: false,
    },
  ];

  const popularRentals = [
    {
      id: '1',
      name: 'Combine Harvester',
      image: require('../assets/Images/harvester.png'),
      price: '₹800/hour',
      description: 'Available for Wheat season',
    },
    {
      id: '2',
      name: 'Water Pump Set',
      image: require('../assets/Images/waterpump.png'),
      price: '₹400/day',
      description: '5 HP Diesel Engine',
    },
  ];

  const getIconComponent = iconName => {
    const iconProps = { size: 30, color: '#333' };
    switch (iconName) {
      case 'tractor':
        return <MaterialCommunityIcons name="tractor" {...iconProps} />;
      case 'leaf':
        return <MaterialCommunityIcons name="leaf" {...iconProps} />;
      case 'hammer-wrench':
        return <MaterialCommunityIcons name="hammer-wrench" {...iconProps} />;
      case 'gear':
        return <MaterialCommunityIcons name="cog" {...iconProps} />;
      case 'cart':
        return <MaterialCommunityIcons name="cart" {...iconProps} />;
      case 'sliders-h':
        return <MaterialCommunityIcons name="tune-vertical" {...iconProps} />;
      case 'calendar':
        return <MaterialCommunityIcons name="calendar" {...iconProps} />;
      default:
        return <MaterialCommunityIcons name="help-circle" {...iconProps} />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Ionicons name="location" size={24} color="#2d5016" />
            <Text style={styles.headerTitle}>Kisaan Connect</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="notifications" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Greeting Section */}
        <View style={styles.greetingSection}>
          <View style={styles.greetingText}>
            <Text style={styles.greetingName}>Ram Ram Mahendra Ji</Text>
            <Text style={styles.greetingSubtext}>Aapka din shubh ho!</Text>
          </View>
          <View style={styles.weatherBox}>
            <MaterialCommunityIcons
              name="white-balance-sunny"
              size={20}
              color="#2d5016"
            />
            <Text style={styles.temperature}>32°C</Text>
            <Text style={styles.weatherType}>CLEAR{'\n'}SKY</Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBarContainer}>
          <Ionicons
            name="search"
            size={20}
            color="#999"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchBar}
            placeholder="Beej, Tractor Part, Machine Khoje..."
            placeholderTextColor="#999"
          />
          <TouchableOpacity style={styles.micButton}>
            <Ionicons name="mic" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Categories Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.categoriesGrid}>
            {categories.map(category => (
              <TouchableOpacity key={category.id} style={styles.categoryItem}>
                <View
                  style={[
                    styles.categoryBox,
                    { backgroundColor: category.color },
                  ]}
                >
                  {getIconComponent(category.icon)}
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Nearby Listings Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nearby Listings</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>Map View</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={nearbyListings}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.listingCard}>
                <View style={styles.listingImageContainer}>
                  <Image source={item.image} style={styles.listingImage} />
                  <View style={styles.priceTag}>
                    <Text style={styles.priceText}>{item.price}</Text>
                  </View>
                </View>
                <View style={styles.listingInfo}>
                  <Text style={styles.listingName}>{item.name}</Text>
                  <View style={styles.listingDetails}>
                    <Ionicons name="location" size={14} color="#666" />
                    <Text style={styles.listingDistance}>{item.distance}</Text>
                  </View>
                  <View style={styles.listingVillage}>
                    <Text style={styles.villageText}>{item.village}</Text>
                    {item.verified && (
                      <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedText}>VERIFIED</Text>
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            )}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        {/* Popular Rentals Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Rentals</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>See Daily Rates</Text>
            </TouchableOpacity>
          </View>
          {popularRentals.map(rental => (
            <TouchableOpacity key={rental.id} style={styles.rentalCard}>
              <Image source={rental.image} style={styles.rentalImage} />
              <View style={styles.rentalInfo}>
                <Text style={styles.rentalName}>{rental.name}</Text>
                <Text style={styles.rentalDescription}>
                  {rental.description}
                </Text>
                <Text style={styles.rentalPrice}>{rental.price}</Text>
              </View>
              <TouchableOpacity style={styles.bookButton}>
                <Text style={styles.bookButtonText}>Book</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* FAB Spacer */}
        <View style={{ height: 30 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 0,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d5016',
    marginLeft: 8,
  },
  greetingSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greetingText: {
    flex: 1,
  },
  greetingName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  greetingSubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  weatherBox: {
    backgroundColor: '#E8F3E8',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  temperature: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  weatherType: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    marginTop: 2,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 12,
    marginBottom: 20,
    borderColor: '#e0e0e0',
    borderWidth: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchBar: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
  },
  micButton: {
    backgroundColor: '#2d5016',
    borderRadius: 50,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  viewAll: {
    fontSize: 12,
    color: '#2d5016',
    fontWeight: '500',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryItem: {
    width: '22%',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryBox: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
  },
  listingCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
    width: 160,
    elevation: 2,
  },
  listingImageContainer: {
    position: 'relative',
  },
  listingImage: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },
  priceTag: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: '#2d5016',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  priceText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  listingInfo: {
    padding: 10,
  },
  listingName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  listingDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  listingDistance: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  listingVillage: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  villageText: {
    fontSize: 11,
    color: '#666',
  },
  verifiedBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  verifiedText: {
    fontSize: 9,
    color: '#2d5016',
    fontWeight: '600',
  },
  rentalCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
  },
  rentalImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
    resizeMode: 'cover',
  },
  rentalInfo: {
    flex: 1,
  },
  rentalName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  rentalDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  rentalPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2d5016',
  },
  bookButton: {
    backgroundColor: '#2d5016',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 16,
    backgroundColor: '#9FCD9F',
    borderRadius: 50,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
});

export default HomeScreen;
