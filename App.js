import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import ProductDetailsScreen from './src/screens/ProductDetailsScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import { COLORS } from './src/theme/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            contentStyle: { backgroundColor: COLORS.background },
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: COLORS.red,
            headerTitleStyle: { color: COLORS.white, fontWeight: '700' },
          }}
        >
          <Stack.Screen
            component={ProductsScreen}
            name="Products"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            component={ProductDetailsScreen}
            name="ProductDetails"
            options={{ title: 'Product Details' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
