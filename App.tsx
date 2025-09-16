import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import MainScreen from './MainScreen';

const Drawer = createDrawerNavigator();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <NavigationContainer>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor="#080808" />
      <Drawer.Navigator
        initialRouteName="Main"
        screenOptions={{
          drawerStyle: {
            backgroundColor: '#1a1a1a',
            width: 200,
          },
          drawerLabelStyle: {
            color: '#fff',
            fontSize: 16,
            fontWeight: '500',
          },
          drawerActiveTintColor: '#ff004f',
          drawerInactiveTintColor: '#ababab',
          headerStyle: {
            backgroundColor: '#080808',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            color: '#fff',
          },
        }}
      >
        <Drawer.Screen
          name="Main"
          component={MainScreen}
          options={{ title: 'Portfolio' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

export default App;