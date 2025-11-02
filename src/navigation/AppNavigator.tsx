// src/navigation/AppNavigator.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import MainScreen from '../screens/MainScreen';
import SkillScreen from '../screens/SkillScreen';

export type RootTabParamList = {
  Main: undefined;
  Skills: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: '#111' },
          headerTintColor: '#fff',
          headerTitleAlign: 'center',
          tabBarActiveTintColor: '#58A6FF',
          tabBarInactiveTintColor: '#8B949E',
          tabBarStyle: { backgroundColor: '#0D1117' },
          tabBarIcon: ({ color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap = 'information-circle';

            if (route.name === 'Main') {
              iconName = 'person'; // ícone para Perfil
            } else if (route.name === 'Skills') {
              iconName = 'bar-chart'; // ícone para Skills
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="Main"
          component={MainScreen}
          options={{ title: 'Meu Perfil' }}
        />
        <Tab.Screen
          name="Skills"
          component={SkillScreen}
          options={{ title: 'Minhas Habilidades' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
