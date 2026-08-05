import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

const GREEN = '#2d7a22';

const ALL_RESULTS = [
  {
    id: '1',
    name: 'Mahindra 575 DI',
    category: 'Tractor',
    price: '₹2.4L',
    icon: 'tractor-variant',
  },
  {
    id: '2',
    name: 'Hybrid Seeds',
    category: 'Seeds',
    price: '₹500/kg',
    icon: 'seed-outline',
  },
  {
    id: '3',
    name: 'Combine Harvester',
    category: 'Machines',
    price: '₹800/hour',
    icon: 'cog',
  },
  {
    id: '4',
    name: 'Water Pump Set',
    category: 'Tools',
    price: '₹400/day',
    icon: 'engine-outline',
  },
  {
    id: '5',
    name: 'Sharbati Wheat Seeds',
    category: 'Seeds',
    price: '₹1,450/10kg',
    icon: 'seed-outline',
  },
  {
    id: '6',
    name: 'John Deere 5050E',
    category: 'Tractor',
    price: '₹2,400/day',
    icon: 'tractor-variant',
  },
  {
    id: '7',
    name: 'Drip Irrigation Kit',
    category: 'Tools',
    price: '₹3,200',
    icon: 'water-outline',
  },
];

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const results = query.trim()
    ? ALL_RESULTS.filter(
        r =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.category.toLowerCase().includes(query.toLowerCase()),
      )
    : ALL_RESULTS;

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
        <View style={styles.searchBox}>
          <Ionicons
            name="search"
            size={17}
            color="#aaa"
            style={{ marginRight: 8 }}
          />
          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            placeholder="Search crops, tools, tractors..."
            placeholderTextColor="#aaa"
            value={query}
            onChangeText={setQuery}
            autoFocus
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color="#bbb" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Results count */}
      <Text style={styles.resultCount}>
        {results.length} result{results.length !== 1 ? 's' : ''}
        {query ? ` for "${query}"` : ''}
      </Text>

      <FlatList
        data={results}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.resultItem} activeOpacity={0.75}>
            <View style={styles.resultIconBox}>
              <Ionicons name="cube-outline" size={22} color={GREEN} />
            </View>
            <View style={styles.resultContent}>
              <Text style={styles.resultName}>{item.name}</Text>
              <Text style={styles.resultCategory}>{item.category}</Text>
            </View>
            <Text style={styles.resultPrice}>{item.price}</Text>
          </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    gap: 10,
  },
  backBtn: {
    padding: 4,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  resultCount: {
    fontSize: 12,
    color: '#888',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  resultItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  resultIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#EDF7ED',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  resultContent: {
    flex: 1,
  },
  resultName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
  },
  resultCategory: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  resultPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: GREEN,
  },
});

export default SearchScreen;
