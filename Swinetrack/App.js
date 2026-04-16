import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Calendar as CalendarIcon, ActivitySquare, PhilippinePeso, Settings as SettingsIcon } from 'lucide-react-native';
import { useStore } from './src/store/useStore';
import * as Notifications from 'expo-notifications';

// Screens
import SetupScreen from './src/screens/SetupScreen';
import HomeScreen from './src/screens/HomeScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import HealthScreen from './src/screens/HealthScreen';
import ExpensesScreen from './src/screens/ExpensesScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import DailyActivityScreen from './src/screens/DailyActivityScreen';
import ExpenseEntryScreen from './src/screens/ExpenseEntryScreen';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          if (route.name === 'Home') return <Home color={color} size={size} />;
          if (route.name === 'Calendar') return <CalendarIcon color={color} size={size} />;
          if (route.name === 'Health') return <ActivitySquare color={color} size={size} />;
          if (route.name === 'Expenses') return <PhilippinePeso color={color} size={size} />;
          if (route.name === 'Settings') return <SettingsIcon color={color} size={size} />;
        },
        tabBarActiveTintColor: '#2e7d32',
        tabBarInactiveTintColor: 'gray',
        headerStyle: { backgroundColor: '#2e7d32' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'SwineTrack' }} />
      <Tab.Screen name="Calendar" component={CalendarScreen} options={{ title: '120-Day Plan' }} />
      <Tab.Screen name="Health" component={HealthScreen} options={{ title: 'Health & Welfare' }} />
      <Tab.Screen name="Expenses" component={ExpensesScreen} options={{ title: 'ROI & Ledger' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const isHydrated = useStore(state => state._hasHydrated);
  const pigProfile = useStore(state => state.pig_profile);

  if (!isHydrated) {
    return null; // or a loading splash
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!pigProfile ? (
          <Stack.Screen name="Setup" component={SetupScreen} options={{ headerShown: false }} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen name="DailyActivity" component={DailyActivityScreen} options={({ route }) => ({ title: `Day ${route.params.day}` })} />
            <Stack.Screen name="ExpenseEntry" component={ExpenseEntryScreen} options={{ title: 'Add Expense' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
