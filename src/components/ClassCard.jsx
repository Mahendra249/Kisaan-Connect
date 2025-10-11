import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ClassCard = ({ classItem, onPress }) => {
  const isLive = classItem.status === 'live';
  const isUpcoming = classItem.status === 'upcoming';
  const isWatched = classItem.status === 'watched';

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.9} onPress={onPress}>
      <View style={styles.thumbnailContainer}>
        <Image
          source={{ uri: classItem.thumbnail }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
        <View style={styles.thumbnailOverlay} />

        {/* Duration Badge */}
        <View style={styles.durationBadge}>
          <Ionicons name="time-outline" size={12} color="white" />
          <Text style={styles.durationText}>{classItem.duration}</Text>
        </View>

        {/* Status Badges */}
        {isLive && (
          <View style={styles.liveBadge}>
            <View style={styles.livePulse} />
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
            <View style={styles.liveViewersContainer}>
              <Ionicons name="people" size={10} color="white" />
              <Text style={styles.liveViewersText}>
                {classItem.liveViewers}
              </Text>
            </View>
          </View>
        )}

        {isUpcoming && (
          <View style={styles.upcomingBadge}>
            <Ionicons name="calendar-outline" size={12} color="white" />
            <Text style={styles.upcomingText}>{classItem.startTime}</Text>
          </View>
        )}

        {/* Progress */}
        {isWatched && classItem.progress && (
          <View style={styles.progressBarContainer}>
            <View
              style={[styles.progressBar, { width: `${classItem.progress}%` }]}
            />
          </View>
        )}
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {classItem.title}
        </Text>

        <View style={styles.tagContainer}>
          <View style={styles.subjectTag}>
            <View style={styles.subjectDot} />
            <Text style={styles.subjectText}>{classItem.subject}</Text>
          </View>
        </View>

        <View style={styles.instructorContainer}>
          <View style={styles.instructorAvatar}>
            <Text style={styles.instructorInitial}>
              {classItem.instructor.charAt(0)}
            </Text>
          </View>
          <Text style={styles.instructor}>{classItem.instructor}</Text>
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.viewsContainer}>
            <Ionicons name="eye-outline" size={14} color="#9ca3af" />
            <Text style={styles.views}>{classItem.views} views</Text>
          </View>
          {isWatched && classItem.progress === 100 && (
            <View style={styles.completedContainer}>
              <Ionicons name="checkmark-circle" size={14} color="#10b981" />
              <Text style={styles.completed}>Completed</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ClassCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden',
  },
  thumbnailContainer: {
    position: 'relative',
    width: '100%',
    height: 180,
    overflow: 'hidden',
  },
  thumbnail: { width: '100%', height: '100%' },
  thumbnailOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: { color: 'white', fontSize: 12, fontWeight: '600' },
  liveBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#ef4444',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 4,
  },
  livePulse: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 20,
    backgroundColor: '#ef4444',
    opacity: 0.6,
  },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'white' },
  liveText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  liveViewersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginLeft: 4,
    paddingLeft: 8,
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(255,255,255,0.3)',
  },
  liveViewersText: { color: 'white', fontSize: 10, fontWeight: '600' },
  upcomingBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#2563eb',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  upcomingText: { color: 'white', fontSize: 11, fontWeight: '700' },
  progressBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: 'rgba(229, 231, 235, 0.8)',
  },
  progressBar: { height: '100%', backgroundColor: '#2563eb' },
  cardContent: { padding: 12 },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 10,
    lineHeight: 22,
    letterSpacing: 0.2,
  },
  tagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  subjectTag: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  subjectDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2563eb',
  },
  subjectText: {
    color: '#2563eb',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  instructorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  instructorAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  instructorInitial: { fontSize: 12, fontWeight: '700', color: '#2563eb' },
  instructor: { fontSize: 13, color: '#4b5563', fontWeight: '500' },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  viewsContainer: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  views: { fontSize: 12, color: '#9ca3af', fontWeight: '500' },
  completedContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  completed: { fontSize: 12, color: '#10b981', fontWeight: '700' },
});
