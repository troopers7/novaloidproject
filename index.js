import React, { useEffect } from 'react';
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
            marginBottom: 4,
          },
          tabBarItemStyle: {
            paddingTop: 6,
            paddingBottom: 6,
          },
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: '#999',
          tabBarStyle: {
            borderTopWidth: 1,
            borderTopColor: '#e0e0e0',
            paddingHorizontal: 4,
            backgroundColor: '#fff',
          },
          headerShown: false,
        })}
      >
        <Tab.Screen
          name="Inventory"
          component={ProductListScreen}
          options={{
            tabBarLabel: 'Inventory',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>📦</Text>
            ),
          }}
        />
        
        <Tab.Screen
          name="AddProduct"
          component={AddProductScreen}
          options={{
            tabBarLabel: 'Add Product',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>➕</Text>
            ),
          }}
        />

        <Tab.Screen
          name="Scanner"
          component={ScannerScreen}
          options={{
            tabBarLabel: 'Scan',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>📱</Text>
            ),
          }}
        />

        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            tabBarLabel: `Cart ${cartItemCount > 0 ? `(${cartItemCount})` : ''}`,
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>🛒</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}
