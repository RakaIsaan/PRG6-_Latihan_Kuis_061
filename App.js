import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import ListScreen from './pages/ListScreen';
import DetailScreen from './pages/DetailScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="List">
        <Stack.Screen 
          name="List" 
          component={ListScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Detail" 
          component={DetailScreen} 
          options={({ route }) => ({ 
            title: route.params?.id ? 'Edit Contact' : 'Add New Contact',
            headerStyle: { backgroundColor: '#87CEEB' },
            headerTintColor: '#fff',
          })} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}