// importaciones
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { createStackNavigator } from '@react-navigation/stack';

import NavegadorPrincipal from './navegacion/NavegadorPrincipal';
import ProveedorGlobal from './datos/ContextoGlobal';

import Login from './pantallas/Login';
import Cargando from './pantallas/Cargando';

const Stack = createStackNavigator();

// render
export default function App() {

  return (

    <ProveedorGlobal>

      <NavigationContainer>

        <Stack.Navigator
          screenOptions={{
            headerShown: false
          }}
        >

          <Stack.Screen
            name="Cargando"
            component={Cargando}
          />

          <Stack.Screen
            name="Login"
            component={Login}
          />

          <Stack.Screen
            name="Principal"
            component={NavegadorPrincipal}
          />

        </Stack.Navigator>

      </NavigationContainer>

    </ProveedorGlobal>
  );
}