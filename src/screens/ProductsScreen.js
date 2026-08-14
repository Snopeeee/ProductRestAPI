import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/productsApi';
import { COLORS } from '../theme/colors';

export default function ProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadProducts = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError('');

    try {
      const productList = await getProducts();
      setProducts(productList);
    } catch {
      setError('Could not load products. Check your internet connection.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const openProductDetails = useCallback(
    (product) => navigation.navigate('ProductDetails', { product }),
    [navigation],
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator color={COLORS.red} size="large" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </SafeAreaView>
    );
  }

  if (error && products.length === 0) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.errorTitle}>Something went wrong</Text>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => loadProducts()}
          style={styles.retryButton}
        >
          <Text style={styles.retryText}>Try Again</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <FlatList
        contentContainerStyle={styles.listContent}
        data={products}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.redLine} />
            <Text style={styles.activity}>ACTIVITY 5</Text>
            <Text style={styles.heading}>Product Catalog</Text>
            <Text style={styles.subheading}>Products loaded from a public REST API</Text>
          </View>
        }
        refreshControl={
          <RefreshControl
            colors={[COLORS.red]}
            onRefresh={() => loadProducts(true)}
            refreshing={refreshing}
            tintColor={COLORS.red}
          />
        }
        renderItem={({ item }) => (
          <ProductCard product={item} onViewDetails={() => openProductDetails(item)} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: COLORS.black, flex: 1 },
  listContent: {
    alignSelf: 'center',
    backgroundColor: COLORS.background,
    maxWidth: 620,
    paddingBottom: 24,
    paddingHorizontal: 16,
    width: '100%',
  },
  header: {
    backgroundColor: COLORS.black,
    marginBottom: 18,
    marginHorizontal: -16,
    paddingBottom: 25,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  redLine: { backgroundColor: COLORS.red, height: 5, marginBottom: 18, width: 48 },
  activity: { color: COLORS.red, fontSize: 12, fontWeight: '900', letterSpacing: 1.5 },
  heading: { color: COLORS.white, fontSize: 30, fontWeight: '900', marginTop: 6 },
  subheading: { color: '#BEBEBE', fontSize: 13, marginTop: 5 },
  centered: {
    alignItems: 'center',
    backgroundColor: COLORS.background,
    flex: 1,
    justifyContent: 'center',
    padding: 28,
  },
  loadingText: { color: COLORS.gray, fontSize: 14, marginTop: 12 },
  errorTitle: { color: COLORS.black, fontSize: 21, fontWeight: '800' },
  errorText: { color: COLORS.gray, fontSize: 14, marginTop: 8, textAlign: 'center' },
  retryButton: {
    backgroundColor: COLORS.red,
    borderRadius: 9,
    marginTop: 18,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  retryText: { color: COLORS.white, fontWeight: '800' },
});
