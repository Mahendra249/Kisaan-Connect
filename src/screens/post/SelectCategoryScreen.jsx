import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PostHeader from '../../components/post/PostHeader';
import ProgressBar from '../../components/post/ProgressBar';
import BottomActionBar from '../../components/post/BottomActionBar';
import { usePost } from '../../context/PostContext';
import { POST_CATEGORIES } from '../../constants/categories';
import { postColors } from '../../theme/postTheme';

const SelectCategoryScreen = ({ navigation }) => {
  const { postData, updatePost } = usePost();
  const canContinue = !!postData.category;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PostHeader
        navigation={navigation}
        title="Kisaan Connect"
        showActions
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <ProgressBar
          step={2}
          leftLabel="STEP 2 OF 4"
          rightLabel="50% Complete"
          progress={50}
        />

        <View style={styles.heading}>
          <Text style={styles.title}>What are you{'\n'}selling/renting?</Text>
          <Text style={styles.subtitle}>
            Select a category to reach the right buyers.
          </Text>
        </View>

        <View style={styles.grid}>
          {POST_CATEGORIES.map(category => {
            const isSelected = postData.category?.id === category.id;
            return (
              <TouchableOpacity
                key={category.id}
                style={[styles.categoryCard, isSelected && styles.categorySelected]}
                onPress={() => updatePost({ category })}
                activeOpacity={0.7}>
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: category.iconBg },
                  ]}>
                  <MaterialCommunityIcons
                    name={category.icon}
                    size={28}
                    color={category.iconColor}
                  />
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
                {isSelected && (
                  <View style={styles.checkMark}>
                    <Ionicons name="checkmark-circle" size={22} color={postColors.primary} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.trustCard}>
          <Ionicons name="shield-checkmark-outline" size={20} color={postColors.primaryLight} />
          <View style={styles.trustContent}>
            <Text style={styles.trustTitle}>Trusted Listing</Text>
            <Text style={styles.trustText}>
              Choosing the right category helps your listing appear in verified
              searches across your district.
            </Text>
          </View>
        </View>
      </ScrollView>

      <BottomActionBar
        title="Continue to Step 3"
        disabled={!canContinue}
        variant="secondary"
        onPress={() => navigation.navigate('AddDetails')}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: postColors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 24,
    gap: 24,
  },
  heading: {
    paddingTop: 8,
    gap: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: postColors.textDark,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 18,
    color: postColors.textMuted,
    lineHeight: 26,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  categoryCard: {
    width: '47%',
    height: 176,
    backgroundColor: postColors.surfaceCard,
    borderRadius: 12,
    padding: 17,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  categorySelected: {
    borderColor: postColors.primary,
    backgroundColor: postColors.surfaceLight,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryName: {
    fontSize: 18,
    color: postColors.textDark,
    lineHeight: 26,
  },
  checkMark: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  trustCard: {
    flexDirection: 'row',
    gap: 16,
    backgroundColor: postColors.surfaceLight,
    borderWidth: 1,
    borderColor: postColors.border,
    borderRadius: 12,
    padding: 17,
    paddingTop: 25,
  },
  trustContent: {
    flex: 1,
    gap: 4,
  },
  trustTitle: {
    fontSize: 16,
    color: postColors.textDark,
    lineHeight: 24,
  },
  trustText: {
    fontSize: 16,
    color: postColors.textMuted,
    lineHeight: 24,
  },
});

export default SelectCategoryScreen;
