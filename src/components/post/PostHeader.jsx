import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { postColors } from '../../theme/postTheme';

const PostHeader = ({
  navigation,
  title = 'Post Listing',
  stepBadge,
  showActions = false,
  onBack,
}) => {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.header}>
      <View style={styles.left}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
          <Ionicons name="chevron-back" size={22} color={postColors.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>{title}</Text>
      </View>
      {stepBadge ? (
        <View style={styles.stepBadge}>
          <Text style={styles.stepText}>{stepBadge}</Text>
        </View>
      ) : showActions ? (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="location-outline" size={22} color={postColors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="notifications-outline" size={22} color={postColors.primary} />
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="notifications-outline" size={20} color={postColors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 48,
    backgroundColor: postColors.background,
    borderBottomWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 2,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: postColors.primary,
  },
  stepBadge: {
    backgroundColor: 'rgba(46, 125, 50, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  stepText: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.primary,
    letterSpacing: 0.1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PostHeader;
