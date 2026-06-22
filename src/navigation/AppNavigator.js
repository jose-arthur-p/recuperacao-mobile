import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import Lista from '../screens/Lista';
import Detalhe from '../screens/Detalhe';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator 
      initialRouteName="Lista"
      screenOptions={{
        headerStyle: { backgroundColor: '#16420a' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="Lista" 
        component={Lista} 
        options={{ title: 'Vitrine' }} 
      />
      <Stack.Screen 
        name="Detalhes" 
        component={Detalhe} 
        options={{ title: 'Detalhes' }} 
      />
    </Stack.Navigator>
  );
}