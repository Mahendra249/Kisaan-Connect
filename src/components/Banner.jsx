import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function Banner({ title, subtitle, badge, buttonText }) {
  return (
    <View style={styles.banner}>
      <Image
        source={{
          uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpBCPh22CCTxujMdsPkkNs671CUyS1Xh5J8w0KFUuN5ZA1pcBGmJLVRVVw3I9Q5h0TK8eu0V_nswxZrVBjxsNcybbVZPwmpanBHAvhL62JD44V3I0v10ruaS7oVDY5NZLEGTcKL1J8y3lQXkDw5nCVWkm3ZZtEe6d4nk-rmvnwvmUW8F6UoBncaE5M9kCstLEcLosXFT9k_nIsCgWWS2zvqAiUUtQ2dYffNuv1YjxEDM-1GbnT9q3LeMnsur1f8TjayrNBJB5rF0GW',
        }}
        style={styles.bannerImage}
      />
      <View style={styles.overlay}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        {/* <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>{buttonText}</Text>
          <Ionicons name="arrow-forward" size={16} color="#2563eb" />
        </TouchableOpacity> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 140,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 8,
  },
  bannerImage: { width: '100%', height: '100%', position: 'absolute' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(37, 99, 235, 0.85)',
    padding: 20,
    justifyContent: 'space-between',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: { color: '#ffffff', fontSize: 12, fontWeight: '600' },
  title: { fontSize: 22, fontWeight: '800', color: '#ffffff', marginBottom: 4 },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginBottom: 16 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '700',
    marginRight: 6,
  },
});
