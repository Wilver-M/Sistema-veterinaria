import React from 'react';

import {
  createBottomTabNavigator
} from '@react-navigation/bottom-tabs';

import {
  createNativeStackNavigator
} from '@react-navigation/native-stack';

import {
  Ionicons
} from '@expo/vector-icons';

import {
  View,
  Text,
  Alert,
  StyleSheet
} from 'react-native';

import Inicio from '../pantallas/Inicio';
import Calendario from '../pantallas/Calendario';
import Mascotas from '../pantallas/Mascotas';
import Chat from '../pantallas/Chat';
import Cuenta from '../pantallas/Cuenta';

import { colores }
from '../estilos/colores';

const Tab =
  createBottomTabNavigator();

const Stack =
  createNativeStackNavigator();


// =========================
// tabs inferiores
// =========================
function TabsPrincipales() {

  const confirmarEmergencia =
    () => {

      Alert.alert(
        '🚑 Emergencia',
        '¿Confirmas solicitar una ambulancia veterinaria a tu ubicación actual?',
        [
          {
            text: 'Cancelar',
            style: 'cancel'
          },

          {
            text: 'Confirmar',
            style: 'destructive',

            onPress: () => {

              Alert.alert(
                'Ambulancia en camino',
                'La clínica veterinaria recibió tu emergencia.'
              );
            }
          }
        ]
      );
    };

  return (

    <Tab.Navigator

      screenOptions={({ route }) => ({

        headerShown: false,

        tabBarActiveTintColor:
          colores.verdeazulado,

        tabBarInactiveTintColor:
          colores.subtitulo,

        tabBarStyle: {
          height: 70,
          paddingBottom: 8,
          paddingTop: 5,
          backgroundColor: '#fff',
          borderTopWidth: 0,
          elevation: 10
        },

        tabBarLabelStyle: {
          fontSize: 11
        },

        tabBarIcon:
          ({ color, focused }) => {

            let iconName;

            if (route.name === 'Inicio') {

              iconName =
                focused
                  ? 'home'
                  : 'home-outline';

            } else if (
              route.name === 'Calendario'
            ) {

              iconName =
                focused
                  ? 'calendar'
                  : 'calendar-outline';

            } else if (
              route.name === 'Mascotas'
            ) {

              iconName =
                focused
                  ? 'paw'
                  : 'paw-outline';

            } else if (
              route.name === 'Chat'
            ) {

              iconName =
                focused
                  ? 'chatbubble'
                  : 'chatbubble-outline';
            }

            return (

              <Ionicons
                name={iconName}
                size={24}
                color={color}
              />

            );
          }

      })}

    >

      <Tab.Screen
        name="Inicio"
        component={Inicio}
      />

      <Tab.Screen
        name="Calendario"
        component={Calendario}
      />

      {/* emergencia */}
      <Tab.Screen
        name="Emergencia"
        component={Inicio}

        listeners={{
          tabPress: e => {

            e.preventDefault();

            confirmarEmergencia();
          }
        }}

        options={{
          tabBarLabel: '',

          tabBarIcon: () => (

            <View style={estilos.emergenciaCircle}>

              <Text style={estilos.emergenciaTexto}>
                🚑
              </Text>

            </View>
          )
        }}
      />

      <Tab.Screen
        name="Mascotas"
        component={Mascotas}
      />

      <Tab.Screen
        name="Chat"
        component={Chat}
      />

    </Tab.Navigator>
  );
}


// =========================
// stack principal
// =========================
export default function NavegadorPrincipal() {

  return (

    <Stack.Navigator>

      <Stack.Screen
        name="Tabs"
        component={TabsPrincipales}
        options={{
          headerShown: false
        }}
      />

      <Stack.Screen
        name="Cuenta"
        component={Cuenta}

        options={{
          title: 'Mi Cuenta',
          headerTintColor: '#fff',

          headerStyle: {
            backgroundColor:
              colores.verdeazulado
          }
        }}
      />

    </Stack.Navigator>
  );
}

const estilos = StyleSheet.create({

  emergenciaCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#E53935',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 8
  },

  emergenciaTexto: {
    fontSize: 26,
    color: '#fff'
  }

});