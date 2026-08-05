import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { postColors } from '../../theme/postTheme';

const BottomActionBar = ({
  title,
  onPress,
  disabled = false,
  hint,
  variant = 'primary',
}) => {
  const isPrimary = variant === 'primary';

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          isPrimary ? styles.primaryBtn : styles.secondaryBtn,
          disabled && styles.disabledBtn,
        ]}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}>
        <Text
          style={[
            styles.buttonText,
            isPrimary ? styles.primaryText : styles.secondaryText,
            disabled && styles.disabledText,
          ]}>
          {title}
        </Text>
        {!disabled && (
          <Ionicons
            name="arrow-forward"
            size={16}
            color={isPrimary ? postColors.white : postColors.textMuted}
          />
        )}
      </TouchableOpacity>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 17,
    paddingBottom: 16,
    backgroundColor: postColors.background,
    borderTopWidth: 1,
    borderTopColor: postColors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 8,
  },
  button: {
    height: 48,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtn: {
    backgroundColor: postColors.primary,
  },
  secondaryBtn: {
    backgroundColor: postColors.progressTrack,
  },
  disabledBtn: {
    backgroundColor: postColors.disabled,
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  primaryText: {
    color: postColors.white,
    fontSize: 20,
  },
  secondaryText: {
    color: postColors.textMuted,
    fontWeight: '400',
  },
  disabledText: {
    color: postColors.white,
  },
  hint: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.textMuted,
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 0.1,
  },
});

export default BottomActionBar;
