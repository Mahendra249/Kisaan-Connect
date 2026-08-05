import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GREEN = '#2d7a22';
const BG = '#f5f5f0';

const TOPICS = [
  {
    id: '1',
    icon: 'cart-outline',
    title: 'Buying/Selling',
    sub: 'Marketplace\nguides',
  },
  {
    id: '2',
    icon: 'hammer-screwdriver',
    title: 'Renting',
    sub: 'Equipment\npolicies',
  },
  {
    id: '3',
    icon: 'account-cog-outline',
    title: 'Account',
    sub: 'Payments &\nsecurity',
  },
  {
    id: '4',
    icon: 'wrench-outline',
    title: 'Technical',
    sub: 'App & tool\nsupport',
  },
];

const ARTICLES = [
  'How to verify your seller account?',
  'Resolving payment delays',
  'Safe rental practices for tractors',
];

export default function HelpSupportScreen({ navigation }) {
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
        {/* Hero card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Help Center</Text>
          <Text style={styles.heroSub}>
            Explore our resources or talk to an expert to get growing.
          </Text>
          <View style={styles.searchBox}>
            <Ionicons
              name="search"
              size={17}
              color="#aaa"
              style={{ marginRight: 8 }}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="How can we help?"
              placeholderTextColor="#aaa"
            />
          </View>
        </View>

        {/* Browse by Topic */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Browse by Topic</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>View All</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.topicsGrid}>
          {TOPICS.map(t => (
            <TouchableOpacity
              key={t.id}
              style={styles.topicCard}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name={t.icon} size={26} color={GREEN} />
              <Text style={styles.topicTitle}>{t.title}</Text>
              <Text style={styles.topicSub}>{t.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Popular Articles */}
        <Text style={styles.sectionTitle2}>Popular Articles</Text>
        <View style={styles.articleList}>
          {ARTICLES.map((a, i) => (
            <TouchableOpacity
              key={i}
              style={styles.articleRow}
              activeOpacity={0.75}
            >
              <MaterialCommunityIcons
                name="file-document-outline"
                size={18}
                color="#555"
                style={{ marginRight: 10 }}
              />
              <Text style={styles.articleText}>{a}</Text>
              <Ionicons name="chevron-forward" size={16} color="#bbb" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Still need help? */}
        <View style={styles.supportCard}>
          <Text style={styles.supportTitle}>Still need help?</Text>
          <Text style={styles.supportBody}>
            Our dedicated support team is available 24/7 to assist you with any
            inquiries.
          </Text>
          <TouchableOpacity style={styles.chatBtn}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={18}
              color="#fff"
            />
            <Text style={styles.chatBtnText}>Chat with Support</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.callBtn}>
            <Ionicons name="call-outline" size={18} color={GREEN} />
            <Text style={styles.callBtnText}>Call Helpline</Text>
          </TouchableOpacity>
        </View>

        {/* Learn More Banner */}
        <View style={styles.learnBanner}>
          <Image
            source={require('../../assets/Images/harvester.png')}
            style={styles.learnBg}
          />
          <View style={styles.learnOverlay}>
            <Text style={styles.learnLabel}>LEARN MORE</Text>
            <Text style={styles.learnTitle}>
              Master Sustainable{'\n'}Farming Practices
            </Text>
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: BG,
  },
  headerBrand: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  brandText: { fontSize: 17, fontWeight: '700', color: '#111' },

  heroCard: {
    backgroundColor: GREEN,
    margin: 16,
    borderRadius: 14,
    padding: 20,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 6,
  },
  heroSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 14,
    lineHeight: 19,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 14,
    height: 42,
  },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#111' },
  sectionTitle2: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  seeAll: { fontSize: 13, color: GREEN, fontWeight: '600' },

  topicsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 20,
  },
  topicCard: {
    width: '47%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 1,
  },
  topicTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
    marginTop: 8,
    marginBottom: 3,
  },
  topicSub: { fontSize: 12, color: '#888', lineHeight: 17 },

  articleList: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 1,
    marginBottom: 20,
  },
  articleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  articleText: { flex: 1, fontSize: 14, color: '#222' },

  supportCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 18,
    elevation: 1,
    marginBottom: 16,
  },
  supportTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },
  supportBody: {
    fontSize: 13,
    color: '#666',
    lineHeight: 19,
    marginBottom: 14,
  },
  chatBtn: {
    backgroundColor: GREEN,
    borderRadius: 10,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  chatBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  callBtn: {
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 10,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  callBtnText: { color: GREEN, fontSize: 15, fontWeight: '700' },

  learnBanner: {
    marginHorizontal: 16,
    borderRadius: 14,
    overflow: 'hidden',
    height: 110,
  },
  learnBg: { width: '100%', height: '100%', resizeMode: 'cover' },
  learnOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
    padding: 16,
    justifyContent: 'center',
  },
  learnLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '700',
    letterSpacing: 1,
  },
  learnTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#fff',
    marginTop: 4,
    lineHeight: 22,
  },
});
