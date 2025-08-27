import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import SplashScreen from './Screens/SplashScreen';
import Onboarding from './Screens/Onboarding';
import SignIn from './Screens/SignIn';
import Number from './Screens/Number';
import Verification from './Screens/Verification';
import Location from './Screens/Location';
import LogIn from './Screens/LogIn';
import SignUp from './Screens/SignUp';
import ItemPage from './Screens/ItemPage';
import ProductDetail from './Screens/ProductDetail';

import HomeScreen from './Screens/HomeScreen';
import Explore from './Screens/Explore';
import Cart from './Screens/Cart';
import Favourite from './Screens/Favourite';
import Account from './Screens/Account';

import { CartProvider } from './Components/CartContext';
import { FavoritesProvider } from './Components/FavoritesContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 🔹 Bottom Tabs
function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarHideOnKeyboard: true,
        headerShown: false,
        headerTransparent: false,
        headerBackTitleVisible: true,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#53B175',
        tabBarInactiveTintColor: 'grey',
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Shop') iconName = 'storefront';
          else if (route.name === 'Explore') iconName = 'content-paste-search';
          else if (route.name === 'Cart') iconName = 'add-shopping-cart';
          else if (route.name === 'Favourite') iconName = 'favorite-outline';
          else if (route.name === 'Account') iconName = 'person-outline';

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Shop" component={HomeScreen} />
      <Tab.Screen
        name="Explore"
        component={Explore}
        options={{
          headerShown: true,
          headerTitle: 'Find Product',
          headerTitleAlign: 'center',
        }}
      />
      <Tab.Screen
        name="Cart"
        component={Cart}
        options={{
          headerShown: true,
          headerTitle: 'My Cart',
          headerTitleAlign: 'center',
        }}
      />
      <Tab.Screen
        name="Favourite"
        component={Favourite}
        options={{
          headerShown: true,
          headerTitle: 'Favorurite',
          headerTitleAlign: 'center',
        }}
      />
      <Tab.Screen name="Account" component={Account} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <FavoritesProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="SplashScreen"
            screenOptions={({ navigation }) => ({
              headerTransparent: true, // ✅ har screen ka navbar transparent
              headerTitle: '', // ✅ title hata diya
              headerBackTitleVisible: false, // ✅ default back text remove
              headerTintColor: '#333', // ✅ icon ka color (agar default use karna ho)
              headerLeft: () => (
                <TouchableOpacity onPress={() => navigation.goBack()}>
                  <Icon name="chevron-left" size={30} color="#393636" />
                </TouchableOpacity>
              ),
            })}
          >
            <Stack.Screen
              name="SplashScreen"
              component={SplashScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Onboarding"
              component={Onboarding}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="SignIn"
              component={SignIn}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Number"
              component={Number}
              options={{ headerShown: true }}
            />
            <Stack.Screen
              name="LogIn"
              component={LogIn}
              options={{ headerShown: true }}
            />
            <Stack.Screen
              name="Verification"
              component={Verification}
              options={{ headerShown: true }}
            />
            <Stack.Screen
              name="Location"
              component={Location}
              options={{ headerShown: true }}
            />
            <Stack.Screen
              name="SignUp"
              component={SignUp}
              options={{ headerShown: true }}
            />

            {/* ✅ Login ke baad ye open hoga */}
            <Stack.Screen
              name="Main"
              component={BottomTabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ItemPage"
              component={ItemPage}
              options={{
                headerTitle: 'Beverages',
                headerTitleAlign: 'center',
                headerRight: () => (
                  // 👈 right side
                  <TouchableOpacity>
                    <Icon name="filter-list" size={18} color="#393636" />
                  </TouchableOpacity>
                ),
              }}
            />
            <Stack.Screen
              name="ProductDetail"
              component={ProductDetail}
              options={{
                headerRight: () => (
                  // 👈 right side
                  <TouchableOpacity>
                    <Icon name="ios-share" size={18} color="#393636" />
                  </TouchableOpacity>
                ),
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </FavoritesProvider>
  );
}
