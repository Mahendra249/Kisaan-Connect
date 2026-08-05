import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { postColors } from '../../theme/postTheme';

const ProgressBar = ({ step, total = 4, leftLabel, rightLabel, progress }) => {
  const fillPercent = progress ?? (step / total) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.labels}>
        <Text style={styles.leftLabel}>{leftLabel || `STEP ${step} OF ${total}`}</Text>
        <Text style={styles.rightLabel}>{rightLabel}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${fillPercent}%` }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 4,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 4,
  },
  leftLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.primary,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  rightLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.textMuted,
    letterSpacing: 0.1,
  },
  track: {
    height: 8,
    backgroundColor: postColors.progressTrack,
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: postColors.primary,
    borderRadius: 999,
  },
});

export default ProgressBar;
