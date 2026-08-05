/**
 * ProductCard — shared card used in both SeedMarketScreen and RentHaalScreen.
 *
 * Props:
 *  image        — require(...) or { uri: '...' }
 *  name         — string
 *  rating       — number  e.g. 4.8
 *  seller       — string  (seed) / location  (rent)
 *  price        — string  e.g. '₹1,450'
 *  unit         — string  e.g. '/ 10kg'  or  '/ day'
 *  location     — string  (optional, shown for rent)
 *  actionLabel  — string  'Add to Cart'  |  'Book Now'
 *  onAction     — () => void
 *  onChat       — () => void  (optional, rent only)
 *  onFav        — () => void
 *  isFav        — bool
 *  variant      — 'seed' | 'rent'  (controls layout tweaks)
 */

import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GREEN = '#2d7a22';
const LIGHT_GREEN = '#EDF7ED';

const ProductCard = ({
  image,
  name,
  rating,
  seller,
  price,
  unit,
  location,
  actionLabel = 'Add to Cart',
  onAction,
  onChat,
  onFav,
  isFav = false,
  variant = 'seed',
}) => {
  return (
    <View style={styles.card}>
      {/* ── Image ── */}
      <View style={styles.imageWrapper}>
        <Image source={image} style={styles.image} />

        {/* Rating badge – top left */}
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={11} color="#FFD700" />
          <Text style={styles.ratingText}>{rating}</Text>
        </View>

        {/* Fav icon – top right */}
        <TouchableOpacity
          style={styles.favBtn}
          onPress={onFav}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isFav ? 'heart' : 'heart-outline'}
            size={18}
            color={isFav ? '#e53935' : '#fff'}
          />
        </TouchableOpacity>
      </View>

      {/* ── Body ── */}
      <View style={styles.body}>
        {/* Name + Price row */}
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={2}>
            {name}
          </Text>
          <View style={styles.priceBlock}>
            <Text style={styles.price}>{price}</Text>
            {unit ? <Text style={styles.unit}>{unit}</Text> : null}
          </View>
        </View>

        {/* Seller / company */}
        <View style={styles.sellerRow}>
          <MaterialCommunityIcons
            name="check-decagram"
            size={14}
            color={GREEN}
          />
          <Text style={styles.sellerText} numberOfLines={1}>
            {seller}
          </Text>
        </View>

        {/* Location row */}
        {location ? (
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={13} color="#888" />
            <Text style={styles.locationText}>{location}</Text>
          </View>
        ) : null}

        {/* Action row */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[
              styles.actionBtn,
              variant === 'rent' && styles.actionBtnRent,
            ]}
            onPress={onAction}
            activeOpacity={0.85}
          >
            <Text style={styles.actionBtnText}>{actionLabel}</Text>
          </TouchableOpacity>

          {/* Chat button — rent variant only */}
          {variant === 'rent' && onChat ? (
            <TouchableOpacity
              style={styles.chatBtn}
              onPress={onChat}
              activeOpacity={0.8}
            >
              <Ionicons name="chatbubble-outline" size={18} color={GREEN} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },

  /* Image */
  imageWrapper: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  ratingBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.52)',
    borderRadius: 20,
    paddingHorizontal: 7,
    paddingVertical: 3,
    gap: 3,
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  favBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 20,
    padding: 5,
  },

  /* Body */
  body: {
    padding: 14,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#111',
    lineHeight: 20,
  },
  priceBlock: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: GREEN,
  },
  unit: {
    fontSize: 11,
    color: '#888',
    marginTop: 1,
  },
  sellerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 4,
  },
  sellerText: {
    fontSize: 12,
    color: '#555',
    fontWeight: '500',
    flex: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginBottom: 12,
  },
  locationText: {
    fontSize: 12,
    color: '#888',
  },

  /* Actions */
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  actionBtn: {
    flex: 1,
    backgroundColor: GREEN,
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: 'center',
  },
  actionBtnRent: {
    borderRadius: 8,
  },
  actionBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  chatBtn: {
    width: 42,
    height: 42,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: GREEN,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProductCard;
