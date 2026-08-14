import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS } from '../theme/colors';

function DetailRow({ label, value }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

export default function ProductDetailsScreen({ route }) {
  const { product } = route.params;

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Image
          accessibilityLabel={`${product.title} product image`}
          resizeMode="contain"
          source={{ uri: product.thumbnail }}
          style={styles.image}
        />

        <View style={styles.body}>
          <Text style={styles.category}>{product.category.toUpperCase()}</Text>
          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            <View style={styles.ratingBadge}>
              <Text style={styles.rating}>★ {product.rating.toFixed(1)}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          <Text style={styles.sectionTitle}>Product Information</Text>
          <View style={styles.detailsCard}>
            <DetailRow label="Brand" value={product.brand || 'Not specified'} />
            <DetailRow label="Stock" value={`${product.stock} available`} />
            <DetailRow label="Status" value={product.availabilityStatus || 'Available'} />
            <DetailRow label="Shipping" value={product.shippingInformation || 'Standard shipping'} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: COLORS.background, flex: 1 },
  content: {
    alignSelf: 'center',
    maxWidth: 620,
    paddingBottom: 28,
    width: '100%',
  },
  image: { backgroundColor: COLORS.white, height: 300, width: '100%' },
  body: { padding: 20 },
  category: {
    color: COLORS.red,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  title: { color: COLORS.black, fontSize: 28, fontWeight: '900', marginTop: 7 },
  priceRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  price: { color: COLORS.red, fontSize: 28, fontWeight: '900' },
  ratingBadge: {
    backgroundColor: COLORS.black,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  rating: { color: COLORS.white, fontSize: 13, fontWeight: '800' },
  sectionTitle: { color: COLORS.black, fontSize: 17, fontWeight: '900', marginTop: 25 },
  description: { color: COLORS.gray, fontSize: 14, lineHeight: 22, marginTop: 8 },
  detailsCard: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 10,
    paddingHorizontal: 15,
  },
  detailRow: {
    borderBottomColor: COLORS.border,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  detailLabel: { color: COLORS.gray, fontSize: 13 },
  detailValue: {
    color: COLORS.black,
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 20,
    textAlign: 'right',
  },
});
