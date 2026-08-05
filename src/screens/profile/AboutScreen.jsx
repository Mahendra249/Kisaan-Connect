import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GREEN = '#2d7a22';
const BG = '#f5f5f0';

const ValueCard = ({ icon, title, body, highlighted }) => (
  <View style={[styles.valueCard, highlighted && styles.valueCardHighlight]}>
    <View
      style={[styles.valueIconBox, highlighted && styles.valueIconBoxHighlight]}
    >
      <MaterialCommunityIcons
        name={icon}
        size={22}
        color={highlighted ? '#fff' : GREEN}
      />
    </View>
    <Text
      style={[styles.valueTitle, highlighted && styles.valueTitleHighlight]}
    >
      {title}
    </Text>
    <Text style={[styles.valueBody, highlighted && styles.valueBodyHighlight]}>
      {body}
    </Text>
  </View>
);

export default function AboutScreen({ navigation }) {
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
        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <Image
            source={require('../../assets/Images/tractor.png')}
            style={styles.heroImage}
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>Our Roots in the Soil</Text>
            <Text style={styles.heroSub}>
              Founded in 2021, AgriGrow started with a single vision: to bridge
              the gap between traditional wisdom and modern digital solutions.
            </Text>
          </View>
        </View>

        {/* Mission */}
        <View style={styles.missionBox}>
          <Text style={styles.missionLabel}>OUR MISSION</Text>
          <Text style={styles.missionTitle}>
            Empowering 140 Million{'\n'}Indian Farmers
          </Text>
          <Text style={styles.missionBody}>
            We are dedicated to building a digital ecosystem that provides every
            farmer in India with the tools, data, and market access they need to
            thrive. Through real-time crop insights and direct trade
            connectivity, we turn challenges into growth.
          </Text>
        </View>

        {/* Values */}
        <ValueCard
          icon="eye-outline"
          title="Transparency"
          body="We believe in open data and fair pricing for every link in the agricultural supply chain."
        />
        <ValueCard
          icon="lightbulb-outline"
          title="Innovation"
          body="Harnessing AI and IoT to predict pest outbreaks and optimize irrigation schedules autonomously."
          highlighted
        />
        <ValueCard
          icon="leaf"
          title="Sustainability"
          body="Promoting regenerative practices that keep India's soil fertile for generations to come."
        />

        {/* Actions */}
        <View style={styles.actionList}>
          <TouchableOpacity style={styles.actionRow}>
            <Ionicons name="star-outline" size={20} color="#555" />
            <Text style={styles.actionText}>Rate Us on Store</Text>
            <Ionicons name="chevron-forward" size={18} color="#bbb" />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.actionRow}>
            <MaterialCommunityIcons
              name="share-variant-outline"
              size={20}
              color="#555"
            />
            <Text style={styles.actionText}>Share App with Friends</Text>
            <Ionicons name="chevron-forward" size={18} color="#bbb" />
          </TouchableOpacity>
        </View>

        {/* Version + Footer */}
        <View style={styles.versionRow}>
          <View>
            <Text style={styles.versionLabel}>Current Version</Text>
            <Text style={styles.versionNumber}>
              AgriGrow v2.4.1{'\n'}(Stable)
            </Text>
          </View>
          <Text style={styles.upToDate}>Up to{'\n'}date</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerCopy}>
            © 2024 AgriGrow Technologies Private Limited
          </Text>
          <View style={styles.footerLinks}>
            <TouchableOpacity onPress={() => navigation.navigate('Legal')}>
              <Text style={styles.footerLink}>Privacy Policy</Text>
            </TouchableOpacity>
            <Text style={styles.footerDot}> · </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Legal')}>
              <Text style={styles.footerLink}>Terms of Service</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  headerBrand: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  brandText: { fontSize: 17, fontWeight: '700', color: '#111' },

  /* Hero */
  heroBanner: { height: 200, position: 'relative' },
  heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 16,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  heroSub: { color: 'rgba(255,255,255,0.85)', fontSize: 12, lineHeight: 17 },

  /* Mission */
  missionBox: {
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  missionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#888',
    letterSpacing: 1,
    marginBottom: 8,
  },
  missionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 27,
  },
  missionBody: {
    fontSize: 13,
    color: '#555',
    lineHeight: 20,
    textAlign: 'center',
  },

  /* Value cards */
  valueCard: {
    marginHorizontal: 16,
    marginTop: 16,
    padding: 18,
    borderRadius: 14,
    backgroundColor: '#fff',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  valueCardHighlight: { backgroundColor: GREEN },
  valueIconBox: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#EDF7ED',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  valueIconBoxHighlight: { backgroundColor: 'rgba(255,255,255,0.2)' },
  valueTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },
  valueTitleHighlight: { color: '#fff' },
  valueBody: { fontSize: 13, color: '#555', lineHeight: 19 },
  valueBodyHighlight: { color: 'rgba(255,255,255,0.85)' },

  /* Actions */
  actionList: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 1,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  actionText: { flex: 1, fontSize: 14, color: '#222', fontWeight: '500' },
  divider: { height: 1, backgroundColor: '#f0f0f0', marginLeft: 16 },

  /* Version */
  versionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  versionLabel: { fontSize: 11, color: '#888', marginBottom: 4 },
  versionNumber: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111',
    lineHeight: 19,
  },
  upToDate: {
    fontSize: 12,
    color: GREEN,
    fontWeight: '600',
    textAlign: 'right',
  },

  /* Footer */
  footer: { paddingHorizontal: 16, paddingBottom: 8, alignItems: 'center' },
  footerCopy: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    marginBottom: 6,
  },
  footerLinks: { flexDirection: 'row', alignItems: 'center' },
  footerLink: { fontSize: 13, color: GREEN, fontWeight: '600' },
  footerDot: { fontSize: 13, color: '#888' },
});
