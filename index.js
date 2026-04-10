import React, { useEffect } from 'react';
import { registerRootComponent } from 'expo';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useDispatch, useSelector } from 'react-redux';
import { Text, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

import store from './src/redux/store';
import { setProducts } from './src/redux/productsSlice';
import storageService from './src/services/storageService';

import ProductListScreen from './src/screens/ProductListScreen';
import AddProductScreen from './src/screens/AddProductScreen';
import ScannerScreen from './src/screens/ScannerScreen';
import CartScreen from './src/screens/CartScreen';

const Tab = createBottomTabNavigator();

function RootNavigator() {
  const dispatch = useDispatch();
  const cartItemCount = useSelector(state => state.cart.itemCount);
  const [isReady, setIsReady] = React.useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Load products from storage
        const savedProducts = await storageService.getProducts();
        dispatch(setProducts(savedProducts));
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsReady(true);
      }
    }

    prepare();
  }, [dispatch]);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <Text>Loading Inventory App...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
            marginBottom: 2,
          },
          tabBarItemStyle: {
            paddingTop: 8,
            paddingBottom: 8,
          },
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: '#666',
          tabBarStyle: {
            height: 70,
            borderTopWidth: 1,
            borderTopColor: '#e0e0e0',
            paddingHorizontal: 8,
            paddingTop: 8,
            paddingBottom: 8,
            backgroundColor: '#fff',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 8,
          },
          headerShown: false,
        })}
      >
        <Tab.Screen
          name="Inventory"
          component={ProductListScreen}
          options={{
            tabBarLabel: 'Inventory',
            tabBarIcon: ({ color, focused }) => (
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 24, color, marginBottom: 2 }}>📦</Text>
                {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#4CAF50', marginTop: 2 }} />}
              </View>
            ),
          }}
        />
        
        <Tab.Screen
          name="AddProduct"
          component={AddProductScreen}
          options={{
            tabBarLabel: 'Add Product',
            tabBarIcon: ({ color, focused }) => (
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 24, color, marginBottom: 2 }}>➕</Text>
                {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#4CAF50', marginTop: 2 }} />}
              </View>
            ),
          }}
        />

        <Tab.Screen
          name="Scanner"
          component={ScannerScreen}
          options={{
            tabBarLabel: 'Scan',
            tabBarIcon: ({ color, focused }) => (
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 24, color, marginBottom: 2 }}>📱</Text>
                {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#4CAF50', marginTop: 2 }} />}
              </View>
            ),
          }}
        />

        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            tabBarLabel: `Cart ${cartItemCount > 0 ? `(${cartItemCount})` : ''}`,
            tabBarIcon: ({ color, focused }) => (
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 24, color, marginBottom: 2 }}>🛒</Text>
                {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#4CAF50', marginTop: 2 }} />}
              </View>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

function App() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}

export default registerRootComponent(App);
