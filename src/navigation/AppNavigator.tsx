import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { createBottomTabNavigator, BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import HomeScreen from '../screens/HomeScreen';
import DashboardScreen from '../screens/DashboardScreen';
import TicketBookingScreen from '../screens/TicketBookingScreen';
import TicketsScreen from '../screens/TicketsScreen';

export interface DestinationDetailParams {
  id: number;
  title: string;
  country: string;
  imageUrl: any; 
  rating: number; 
  price: number; 
  description: string;
  coordinates: { lat: number; lng: number };
}

export type RootStackParamList = {
  Home: undefined;
  Dashboard: { screen: keyof DashboardTabParamList };
  TicketBooking: DestinationDetailParams; 
};

export type DashboardTabParamList = {
  HomeDashboard: undefined;
  TicketsTab: undefined;
  ProfileTab: undefined; 
  MessagesTab: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> = 
  NativeStackScreenProps<RootStackParamList, T>;

export type DashboardTabScreenProps<T extends keyof DashboardTabParamList> = 
  BottomTabScreenProps<DashboardTabParamList, T>;

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<DashboardTabParamList>();

const getTabBarIcon = (routeName: keyof DashboardTabParamList, focused: boolean) => {
  let iconName: string;
  const iconSize = 36;
  const iconColor = focused ? '#FFFFFF' : '#A9A9A9';

  if (routeName === 'HomeDashboard') {
    iconName = focused ? 'home' : 'home-outline';
  } else if (routeName === 'TicketsTab') {
    iconName = focused ? 'ticket' : 'ticket-outline'; 
  } else if (routeName === 'ProfileTab') {
    iconName = focused ? 'person' : 'person-outline';
  } else { 
    iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
  }
  
  return <Icon name={iconName} size={iconSize} color={iconColor} />;
};


const DashboardTabs = () => {
  return (
    <Tab.Navigator
      initialRouteName={"HomeDashboard" as keyof DashboardTabParamList} 
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBarStyle,
      }}
    >
      <Tab.Screen 
        name="HomeDashboard" 
        component={DashboardScreen} 
        options={() => ({ 
          tabBarIcon: ({ focused }) => getTabBarIcon('HomeDashboard', focused),
        })}
      />
      
      <Tab.Screen 
        name="TicketsTab" 
        component={TicketsScreen} 
        options={() => ({
          tabBarIcon: ({ focused }) => getTabBarIcon('TicketsTab', focused),
        })}
      />
      
      <Tab.Screen 
        name="ProfileTab" 
        component={DashboardScreen} 
        options={() => ({
          tabBarIcon: ({ focused }) => getTabBarIcon('ProfileTab', focused),
        })}
      />
    </Tab.Navigator>
  );
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}> 
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Dashboard" component={DashboardTabs} /> 
        <Stack.Screen name="TicketBooking" component={TicketBookingScreen} /> 
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: '#131E2E',
    borderTopWidth: 0,
    elevation: 5,
    height: 84, 
    paddingHorizontal: 48, 
  },
});