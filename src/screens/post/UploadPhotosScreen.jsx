import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import PostHeader from '../../components/post/PostHeader';
import BottomActionBar from '../../components/post/BottomActionBar';
import { usePost } from '../../context/PostContext';
import { postColors } from '../../theme/postTheme';

const MAX_PHOTOS = 4;

const SAMPLE_PHOTO =
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400';

const UploadPhotosScreen = ({ navigation }) => {
  const { postData, updatePost } = usePost();
  const photoCount = postData.photos.length;
  const canContinue = photoCount >= 1;

  const addPhoto = () => {
    if (photoCount < MAX_PHOTOS) {
      updatePost({ photos: [...postData.photos, SAMPLE_PHOTO] });
    }
  };

  const removePhoto = index => {
    updatePost({ photos: postData.photos.filter((_, i) => i !== index) });
  };

  const renderGallerySlot = index => {
    const photo = postData.photos[index];
    if (photo) {
      return (
        <TouchableOpacity
          key={index}
          style={styles.thumbnailFilled}
          onLongPress={() => removePhoto(index)}>
          <Image source={{ uri: photo }} style={styles.thumbnailImage} />
          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => removePhoto(index)}>
            <Ionicons name="close-circle" size={22} color="#fff" />
          </TouchableOpacity>
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity
        key={index}
        style={styles.thumbnailEmpty}
        onPress={addPhoto}>
        <Ionicons name="image-outline" size={18} color={postColors.border} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PostHeader
        navigation={navigation}
        title="Post Listing"
        stepBadge="Step 1/4"
        onBack={() => navigation.getParent()?.navigate('Home')}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.intro}>
          <Text style={styles.heading}>Showcase your item</Text>
          <Text style={styles.subheading}>
            Better photos help you find buyers 2x faster.
          </Text>
        </View>

        <TouchableOpacity style={styles.mainUpload} onPress={addPhoto}>
          <View style={styles.cameraCircle}>
            <MaterialCommunityIcons
              name="camera-plus"
              size={30}
              color={postColors.white}
            />
          </View>
          <Text style={styles.mainUploadTitle}>Add Main Photo</Text>
          <Text style={styles.mainUploadSub}>Tap to start</Text>
        </TouchableOpacity>

        <View style={styles.gallerySection}>
          <View style={styles.galleryHeader}>
            <Text style={styles.galleryLabel}>
              PHOTO GALLERY ({photoCount}/{MAX_PHOTOS})
            </Text>
            {canContinue && (
              <Ionicons
                name="checkmark-circle"
                size={22}
                color={postColors.primaryLight}
              />
            )}
          </View>
          <View style={styles.galleryGrid}>
            {Array.from({ length: MAX_PHOTOS }).map((_, i) =>
              renderGallerySlot(i),
            )}
          </View>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionButton} onPress={addPhoto}>
            <MaterialCommunityIcons
              name="camera"
              size={20}
              color={postColors.primary}
            />
            <Text style={styles.actionButtonText}>Open Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={addPhoto}>
            <Ionicons name="images-outline" size={20} color={postColors.primary} />
            <Text style={styles.actionButtonText}>Gallery</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tipCard}>
          <Ionicons name="bulb-outline" size={20} color={postColors.primaryLight} />
          <Text style={styles.tipText}>
            Take clear photos in daylight for better sales. Show all sides of the
            equipment and highlight any important features or labels.
          </Text>
        </View>
      </ScrollView>

      <BottomActionBar
        title="Next Step"
        disabled={!canContinue}
        hint={
          !canContinue ? 'Please add at least 1 photo to continue' : undefined
        }
        onPress={() => navigation.navigate('SelectCategory')}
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
  intro: {
    gap: 4,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    color: postColors.textDark,
    lineHeight: 28,
  },
  subheading: {
    fontSize: 16,
    color: postColors.textMuted,
    lineHeight: 24,
  },
  mainUpload: {
    backgroundColor: postColors.surfaceLight,
    borderWidth: 2,
    borderColor: postColors.border,
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 48,
    alignItems: 'center',
    gap: 16,
  },
  cameraCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: postColors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainUploadTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: postColors.primary,
  },
  mainUploadSub: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.textMuted,
    letterSpacing: 0.1,
  },
  gallerySection: {
    gap: 16,
  },
  galleryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  galleryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.textMuted,
    letterSpacing: 0.7,
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  thumbnailFilled: {
    width: '47%',
    aspectRatio: 1,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: postColors.progressTrack,
    borderWidth: 1,
    borderColor: postColors.border,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removeBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
  },
  thumbnailEmpty: {
    width: '47%',
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: postColors.surfaceCard,
    borderWidth: 1,
    borderColor: postColors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    backgroundColor: postColors.surfaceMuted,
    borderWidth: 1,
    borderColor: postColors.border,
    borderRadius: 12,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: postColors.primary,
  },
  tipCard: {
    flexDirection: 'row',
    gap: 16,
    backgroundColor: postColors.tipBg,
    borderWidth: 1,
    borderColor: postColors.accent,
    borderRadius: 12,
    padding: 17,
    paddingTop: 25,
  },
  tipText: {
    flex: 1,
    fontSize: 16,
    color: postColors.primaryLight,
    lineHeight: 24,
  },
});

export default UploadPhotosScreen;
