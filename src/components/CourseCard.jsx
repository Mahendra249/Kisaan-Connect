import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function CourseCard({ course }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.9}>
      <Image source={{ uri: course.img }} style={styles.image} />
      <View style={styles.ratingBadge}>
        <Ionicons name="star" size={10} color="#fbbf24" />
        <Text style={styles.ratingText}>{course.rating}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{course.title}</Text>
        <Text style={styles.desc}>{course.desc}</Text>
        <View style={styles.footer}>
          <View style={styles.students}>
            <Ionicons name="people" size={12} color="#64748b" />
            <Text style={styles.studentsText}>{course.students}</Text>
          </View>
          <View style={styles.enrollButton}>
            <Text style={styles.enrollText}>Enroll</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 180, // slightly smaller width
    backgroundColor: '#fff',
    borderRadius: 14,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    overflow: 'hidden',
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4, // Android shadow
  },
  image: { width: '100%', height: 120 },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.95)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1e293b',
    marginLeft: 2,
  },
  content: { padding: 10 },
  title: { fontSize: 14, fontWeight: '700', color: '#1e293b', marginBottom: 2 },
  desc: { fontSize: 11, color: '#64748b', marginBottom: 8 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  students: { flexDirection: 'row', alignItems: 'center' },
  studentsText: { fontSize: 10, color: '#64748b', marginLeft: 2 },
  enrollButton: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  enrollText: { fontSize: 10, fontWeight: '700', color: '#2563eb' },
});
