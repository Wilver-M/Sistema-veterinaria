import React from 'react';

import { Image, StyleSheet } from 'react-native';

// componente que muestra el logo de la aplicacion
export default function Logo() {

  return (
    <Image

      source={require('../assets/logo-vetuni.png')}

      style={estilos.logo}
    />
  );
}

// estilos
const estilos = StyleSheet.create({
  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    alignSelf: 'center',
  }
});