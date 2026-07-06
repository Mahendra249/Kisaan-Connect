import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme/colors';

const Header = ({
  title,
  username,
  profileImg,
  showNotification = false,
  onNotificationPress,
}) => {
  const handleNotification = () => {
    if (onNotificationPress) {
      onNotificationPress();
    } else {
      Alert.alert('Notifications', 'No new notifications');
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        {username ? (
          <View style={styles.row}>
            <Image source={{ uri: profileImg }} style={styles.avatar} />
            <View style={styles.textBox}>
              <Text style={styles.greeting}>Hi, {username}</Text>
              <Text style={styles.subtitle}>Welcome back</Text>
            </View>
          </View>
        ) : (
          <Text style={styles.title}>{title}</Text>
        )}

        {showNotification && (
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={handleNotification}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons
              name="notifications-outline"
              size={22}
              color={colors.text}
            />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Header;

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.surface },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  textBox: { flexDirection: 'column' },
  greeting: { fontSize: 14, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  iconBtn: { padding: 6 },
});
