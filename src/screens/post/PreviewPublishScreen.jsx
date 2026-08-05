import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import PostHeader from '../../components/post/PostHeader';
import ProgressBar from '../../components/post/ProgressBar';
import { usePost } from '../../context/PostContext';
import { postColors } from '../../theme/postTheme';

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600';

const PreviewPublishScreen = ({ navigation }) => {
  const { postData, resetPost } = usePost();

  const mainPhoto = postData.photos[0] || DEFAULT_IMAGE;
  const formattedPrice = postData.price
    ? `₹ ${Number(postData.price).toLocaleString('en-IN')}`
    : '₹ 0';

  const conditionLabel =
    postData.condition === 'Like New'
      ? 'Used - Like New'
      : postData.condition;

  const handlePublish = () => {
    Alert.alert(
      'Listing Published!',
      'Your listing is now live on Kisaan Connect.',
      [
        {
          text: 'OK',
          onPress: () => {
            resetPost();
            navigation.popToTop();
            navigation.getParent()?.navigate('Home');
          },
        },
      ],
    );
  };

  const handleSaveDraft = () => {
    Alert.alert('Draft Saved', 'Your listing has been saved as a draft.');
  };

  const handleEdit = screen => {
    navigation.navigate(screen);
  };

  const summaryItems = [
    {
      icon: 'tag-outline',
      label: 'Category',
      value: postData.category?.name || 'Not selected',
      screen: 'SelectCategory',
    },
    {
      icon: 'wrench-outline',
      label: 'Condition',
      value: conditionLabel,
      screen: 'AddDetails',
    },
    {
      icon: 'card-account-phone-outline',
      label: 'Contact Info',
      value: postData.contact,
      screen: 'AddDetails',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PostHeader navigation={navigation} title="Kisaan Connect" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <ProgressBar
          step={4}
          leftLabel="Step 4 of 4"
          rightLabel="Final Review"
          progress={100}
        />

        <Text style={styles.sectionTitle}>Preview Your Listing</Text>

        <View style={styles.previewCard}>
          <View style={styles.imageContainer}>
            <Image source={{ uri: mainPhoto }} style={styles.previewImage} />
            <View style={styles.priceBadge}>
              <Text style={styles.priceText}>{formattedPrice}</Text>
            </View>
            <View style={styles.locationOverlay}>
              <Ionicons name="location" size={14} color="#fff" />
              <Text style={styles.locationText}>{postData.location}</Text>
            </View>
          </View>
          <View style={styles.cardBody}>
            <View style={styles.titleRow}>
              <Text style={styles.itemTitle} numberOfLines={1}>
                {postData.title || 'Untitled Listing'}
              </Text>
              <Ionicons
                name="checkmark-circle"
                size={22}
                color={postColors.primaryLight}
              />
            </View>
            <Text style={styles.description} numberOfLines={2}>
              {postData.description ||
                'No description provided. Add details to attract more buyers.'}
            </Text>
          </View>
        </View>

        <View style={styles.summarySection}>
          {summaryItems.map(item => (
            <View key={item.label} style={styles.summaryRow}>
              <View style={styles.summaryLeft}>
                <View style={styles.summaryIcon}>
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={20}
                    color={postColors.primaryLight}
                  />
                </View>
                <View>
                  <Text style={styles.summaryLabel}>{item.label}</Text>
                  <Text style={styles.summaryValue}>{item.value}</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => handleEdit(item.screen)}>
                <Text style={styles.editBtn}>Edit</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.proTip}>
          <Ionicons name="bulb" size={24} color={postColors.accentTip} />
          <View style={styles.proTipContent}>
            <Text style={styles.proTipTitle}>Pro Tip: Trust leads to sales</Text>
            <Text style={styles.proTipText}>
              Verified listings with clear village details get 2x more calls from
              interested buyers.
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.publishBtn} onPress={handlePublish}>
            <Text style={styles.publishText}>Publish Listing</Text>
            <Ionicons name="cloud-upload-outline" size={18} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.draftBtn} onPress={handleSaveDraft}>
            <Text style={styles.draftText}>Save as Draft</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
    paddingBottom: 100,
    gap: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: postColors.textDark,
    lineHeight: 28,
    paddingTop: 8,
  },
  previewCard: {
    backgroundColor: postColors.background,
    borderWidth: 1,
    borderColor: postColors.border,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },
  imageContainer: {
    height: 256,
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  priceBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: postColors.accent,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 2,
  },
  priceText: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.primaryLight,
    letterSpacing: 0.1,
  },
  locationOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  locationText: {
    fontSize: 16,
    color: '#fff',
  },
  cardBody: {
    padding: 16,
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: postColors.textDark,
    flex: 1,
    marginRight: 8,
  },
  description: {
    fontSize: 16,
    color: postColors.textMuted,
    lineHeight: 24,
  },
  summarySection: {
    gap: 16,
    paddingVertical: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: postColors.surfaceLight,
    borderWidth: 1,
    borderColor: 'rgba(191, 202, 186, 0.3)',
    borderRadius: 12,
    padding: 17,
  },
  summaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: postColors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.textMuted,
    letterSpacing: 0.1,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: postColors.textDark,
  },
  editBtn: {
    fontSize: 14,
    fontWeight: '700',
    color: postColors.primary,
    letterSpacing: 0.1,
  },
  proTip: {
    flexDirection: 'row',
    gap: 16,
    backgroundColor: postColors.accentBright,
    borderRadius: 12,
    padding: 16,
  },
  proTipContent: {
    flex: 1,
    gap: 4,
  },
  proTipTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: postColors.accentTip,
  },
  proTipText: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.accentTip,
    opacity: 0.9,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  actions: {
    gap: 16,
    paddingTop: 16,
  },
  publishBtn: {
    height: 48,
    backgroundColor: postColors.primary,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  publishText: {
    fontSize: 18,
    fontWeight: '700',
    color: postColors.white,
  },
  draftBtn: {
    height: 48,
    borderWidth: 2,
    borderColor: postColors.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  draftText: {
    fontSize: 18,
    fontWeight: '700',
    color: postColors.primary,
  },
});

export default PreviewPublishScreen;
