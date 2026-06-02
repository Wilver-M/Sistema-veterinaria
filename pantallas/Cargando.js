import React, { useEffect } from 'react';
import {
  View,
  ActivityIndicator
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { colores } from '../estilos/colores';

export default function Cargando({ navigation }) {

  useEffect(() => {
    verificarSesion();
  }, []);

  const verificarSesion = async () => {

    const usuario = await AsyncStorage.getItem('usuario');

    setTimeout(() => {

      if (usuario) {
        navigation.replace('Principal');
      } else {
        navigation.replace('Login');
      }

    }, 1500);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colores.fondo
      }}
    >
      <ActivityIndicator
        size="large"
        color={colores.primario}
      />
    </View>
  );
}