import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '../theme/colors';

export default function ProductCard({ product, onViewDetails }) {
  return (
    <View style={styles.card}>
      <Image
        accessibilityLabel={`${product.title} product image`}
        resizeMode="contain"
        source={{ uri: product.thumbnail }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.category}>{product.category.toUpperCase()}</Text>
        <Text numberOfLines={2} style={styles.title}>
          {product.title}
        </Text>
        <Text numberOfLines={2} style={styles.description}>
          {product.description}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <Text style={styles.rating}>★ {product.rating.toFixed(1)}</Text>
        </View>

        <Pressable
          accessibilityLabel={`View details for ${product.title}`}
          accessibilityRole="button"
          onPress={onViewDetails}
          style={({ pressed }) => [styles.button, pressed ? styles.buttonPressed : null]}
        >
          <Text style={styles.buttonText}>View Details</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    backgroundColor: COLORS.background,
    height: 190,
    width: '100%',
  },
  content: { padding: 16 },
  category: {
    color: COLORS.red,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  title: { color: COLORS.black, fontSize: 20, fontWeight: '800' },
  description: { color: COLORS.gray, fontSize: 13, lineHeight: 19, marginTop: 7 },
  infoRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  price: { color: COLORS.black, fontSize: 22, fontWeight: '900' },
  rating: { color: COLORS.red, fontSize: 14, fontWeight: '700' },
  button: {
    alignItems: 'center',
    backgroundColor: COLORS.red,
    borderRadius: 9,
    marginTop: 14,
    paddingVertical: 12,
  },
  buttonPressed: { backgroundColor: COLORS.darkRed, opacity: 0.85 },
  buttonText: { color: COLORS.white, fontSize: 14, fontWeight: '800' },
});
