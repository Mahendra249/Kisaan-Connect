import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PostHeader from '../../components/post/PostHeader';
import ProgressBar from '../../components/post/ProgressBar';
import { usePost } from '../../context/PostContext';
import { CONDITION_OPTIONS } from '../../constants/categories';
import { postColors } from '../../theme/postTheme';

const MAP_IMAGE =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600';

const AddDetailsScreen = ({ navigation }) => {
  const { postData, updatePost } = usePost();

  const canContinue =
    postData.title.trim().length > 0 && postData.price.trim().length > 0;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PostHeader navigation={navigation} title="Kisaan Connect" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <ProgressBar
          step={3}
          leftLabel="STEP 3 OF 4"
          rightLabel="Details & Pricing"
          progress={75}
        />

        <View style={styles.form}>
          <View style={styles.field}>
            <Text style={styles.label}>Item Title</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Mahindra Tractor Part"
              placeholderTextColor={postColors.textPlaceholder}
              value={postData.title}
              onChangeText={title => updatePost({ title })}
            />
            <Text style={styles.hint}>Short and clear names sell faster.</Text>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Describe what you are selling</Text>
            <View style={styles.textareaWrap}>
              <TextInput
                style={styles.textarea}
                placeholder="Tell buyers about usage, quality, or reason for selling..."
                placeholderTextColor={postColors.textPlaceholder}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                value={postData.description}
                onChangeText={description => updatePost({ description })}
              />
              <TouchableOpacity style={styles.micBtn}>
                <Ionicons name="mic" size={18} color={postColors.primaryLight} />
              </TouchableOpacity>
            </View>
            <Text style={styles.hint}>
              Tip: Press the microphone to speak your description.
            </Text>
          </View>

          <View style={styles.priceCard}>
            <View style={styles.priceRow}>
              <View style={styles.priceField}>
                <Text style={styles.label}>Price (₹)</Text>
                <TextInput
                  style={styles.priceInput}
                  placeholder="Enter amount"
                  placeholderTextColor={postColors.textPlaceholder}
                  keyboardType="numeric"
                  value={postData.price}
                  onChangeText={price => updatePost({ price })}
                />
              </View>
              <View style={styles.negotiableRow}>
                <Text style={styles.label}>Negotiable</Text>
                <Switch
                  value={postData.negotiable}
                  onValueChange={negotiable => updatePost({ negotiable })}
                  trackColor={{
                    false: postColors.progressTrack,
                    true: postColors.accent,
                  }}
                  thumbColor={postColors.white}
                />
              </View>
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Item Condition</Text>
            <View style={styles.conditionRow}>
              {CONDITION_OPTIONS.map(option => {
                const isActive = postData.condition === option;
                return (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.conditionChip,
                      isActive && styles.conditionChipActive,
                    ]}
                    onPress={() => updatePost({ condition: option })}>
                    <Text
                      style={[
                        styles.conditionText,
                        isActive && styles.conditionTextActive,
                      ]}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.locationCard}>
            <View style={styles.locationHeader}>
              <View style={styles.locationInfo}>
                <Ionicons
                  name="location-outline"
                  size={20}
                  color={postColors.primaryLight}
                />
                <View>
                  <Text style={styles.locationTitle}>{postData.location}</Text>
                  <Text style={styles.locationSub}>
                    Automatically detected from GPS
                  </Text>
                </View>
              </View>
              <TouchableOpacity>
                <Text style={styles.changeBtn}>Change</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.mapPreview}>
              <Image source={{ uri: MAP_IMAGE }} style={styles.mapImage} />
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footerWrap}>
        <TouchableOpacity
          style={[styles.continueBtn, !canContinue && styles.continueDisabled]}
          disabled={!canContinue}
          onPress={() => navigation.navigate('PreviewPublish')}>
          <Text style={styles.continueText}>Continue to Last Step</Text>
          <Ionicons name="arrow-forward" size={16} color={postColors.white} />
        </TouchableOpacity>
      </View>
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
    paddingBottom: 120,
    gap: 24,
  },
  form: {
    gap: 32,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.textMuted,
    letterSpacing: 0.1,
    paddingLeft: 4,
  },
  input: {
    backgroundColor: postColors.background,
    borderWidth: 2,
    borderColor: postColors.border,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
    color: postColors.textDark,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  hint: {
    fontSize: 12,
    color: postColors.textMuted,
    paddingLeft: 4,
    fontStyle: 'italic',
  },
  textareaWrap: {
    position: 'relative',
  },
  textarea: {
    backgroundColor: postColors.background,
    borderWidth: 2,
    borderColor: postColors.border,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 60,
    fontSize: 16,
    color: postColors.textDark,
    minHeight: 140,
    lineHeight: 24,
  },
  micBtn: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: postColors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  priceCard: {
    backgroundColor: postColors.surfaceLight,
    borderWidth: 1,
    borderColor: postColors.border,
    borderRadius: 12,
    padding: 17,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 16,
  },
  priceField: {
    flex: 1,
    gap: 6,
  },
  priceInput: {
    backgroundColor: postColors.background,
    borderWidth: 2,
    borderColor: postColors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 20,
    fontWeight: '600',
    color: postColors.textDark,
    height: 48,
  },
  negotiableRow: {
    alignItems: 'center',
    gap: 8,
    paddingBottom: 4,
  },
  conditionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingTop: 4,
  },
  conditionChip: {
    paddingHorizontal: 34,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: postColors.border,
    backgroundColor: postColors.background,
  },
  conditionChipActive: {
    backgroundColor: postColors.primaryLight,
    borderColor: postColors.border,
  },
  conditionText: {
    fontSize: 16,
    color: postColors.textDark,
  },
  conditionTextActive: {
    color: postColors.white,
  },
  locationCard: {
    backgroundColor: postColors.surfaceCard,
    borderRadius: 12,
    padding: 16,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  locationInfo: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
  },
  locationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.textDark,
    letterSpacing: 0.1,
  },
  locationSub: {
    fontSize: 12,
    color: postColors.textMuted,
    marginTop: 2,
  },
  changeBtn: {
    fontSize: 14,
    fontWeight: '600',
    color: postColors.primary,
    letterSpacing: 0.1,
  },
  mapPreview: {
    height: 96,
    borderRadius: 8,
    overflow: 'hidden',
    opacity: 0.6,
  },
  mapImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  footerWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: postColors.background,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 8,
  },
  continueBtn: {
    height: 56,
    backgroundColor: postColors.primary,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 6,
  },
  continueDisabled: {
    opacity: 0.5,
  },
  continueText: {
    fontSize: 18,
    color: postColors.white,
  },
});

export default AddDetailsScreen;
