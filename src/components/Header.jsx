// AppHeader.js
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Platform,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function Header({
  title,
  username,
  profileImg,
  showNotification = true,
  onNotificationPress,
}) {
  return (
    <View style={styles.header}>
      {username ? (
        <View>
          <Text style={styles.greeting}>Hello</Text>
          <Text style={styles.username}>{username}</Text>
        </View>
      ) : (
        <View style={{ width: 30 }} />
      )}

      {title && <Text style={styles.headerTitle}>{title}</Text>}

      <View style={styles.rightContainer}>
        {showNotification && (
          <TouchableOpacity
            onPress={onNotificationPress}
            style={styles.notificationBtn}
          >
            <Ionicons name="notifications-outline" size={20} color="#2563eb" />
          </TouchableOpacity>
        )}
        {profileImg && (
          <Image source={{ uri: profileImg }} style={styles.profileImage} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    shadowColor: 'transparent',
    backgroundColor: '#f5f7fa',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    ...Platform.select({
      ios: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
      },
      android: { elevation: 6 },
    }),
  },
  greeting: { fontSize: 12, color: '#64748b', marginBottom: 2 },
  username: { fontSize: 18, fontWeight: '700', color: '#1e293b' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#2563eb' },
  rightContainer: { flexDirection: 'row', alignItems: 'center' },
  profileImage: {
    width: 35,
    height: 35,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#2563eb',
    marginLeft: 12,
  },
  notificationBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2563eb15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
});
