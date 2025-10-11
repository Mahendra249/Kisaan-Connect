import React from 'react';
import { View, Text, ScrollView, StatusBar } from 'react-native';
import StatsCard from '../components/StatsCard';
import CourseCard from '../components/CourseCard';
import TestCard from '../components/TestCard';
import Header from '../components/Header';
import Banner from '../components/Banner';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const stats = [
    { label: 'Study Hours', value: '42h', icon: 'time', color: '#3b82f6' },
    { label: 'Tests Taken', value: '18', icon: 'checkbox', color: '#8b5cf6' },
    { label: 'Avg Score', value: '87%', icon: 'trophy', color: '#f59e0b' },
  ];

  const courses = [
    {
      title: 'UPSC Prelims 2025',
      desc: 'Complete General Studies',
      students: '3.5k',
      img: 'https://news.examcart.in/wp-content/uploads/2024/03/upsc-ias-2024.png',
      rating: '4.9',
    },
    {
      title: 'Rajasthan PSC Exam',
      desc: 'Full syllabus & mock tests',
      students: '1.8k',
      img: 'https://i.cdn.newsbytesapp.com/hn/images/l30320240201172029.jpeg',
      rating: '4.7',
    },
    {
      title: 'RPSC Rajasthan GK',
      desc: 'Important Rajasthan history & culture',
      students: '1.2k',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVrpKVWgzf2UgT79w9pxRu-H6lMuPUCQySNmUzyVK8KS2HCmHGIkmqdNcYFjgv2aEWgIU&usqp=CAU',
      rating: '4.8',
    },
  ];

  const tests = [
    {
      title: 'RPSC Mock Test',
      time: 'Today, 11:00 AM',
      duration: '2 hours',
      icon: 'book',
      color: '#3b82f6',
    },
    {
      title: 'UPSC Daily Quiz',
      time: 'Tomorrow, 5:00 PM',
      duration: '1 hour',
      icon: 'school',
      color: '#8b5cf6',
    },
    {
      title: 'General Studies Test',
      time: 'Dec 15, 3:00 PM',
      duration: '1.5 hours',
      icon: 'clipboard',
      color: '#06b6d4',
    },
  ];

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: '#ffffff', marginBottom: 70 }}
    >
      <StatusBar barStyle="dark-content" />
      <Header
        username="Ethan Carter"
        profileImg="https://i.pravatar.cc/150?img=12"
        onNotificationPress={() => alert('Notifications!')}
      />
      <ScrollView
        style={{ paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{ flexDirection: 'row', marginVertical: 5, marginBottom: 12 }}
        >
          <StatsCard {...stats[0]} />
          <StatsCard {...stats[1]} />
          <StatsCard {...stats[2]} />
        </View>

        <Banner
          title="Rajasthan Exams 2025"
          subtitle="Get Ready with Complete Prep"
          badge="🔥 Trending"
          buttonText="Start Learning"
        />

        <Text style={{ fontSize: 18, fontWeight: '700', marginVertical: 16 }}>
          Popular Courses
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 10 }}
        >
          {courses.map((c, i) => (
            <CourseCard key={i} course={c} />
          ))}
        </ScrollView>

        <Text style={{ fontSize: 18, fontWeight: '700', marginVertical: 16 }}>
          Upcoming Tests
        </Text>
        {tests.map((t, i) => (
          <TestCard key={i} test={t} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
