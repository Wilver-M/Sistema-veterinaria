import React from 'react';

import { View, StyleSheet } from 'react-native';

import { colores } from '../estilos/colores';

// componente reutilizable que actua como una tarjeta contenedora
// recibe children, que representa cualquier contenido que se le pase dentro
export default function Tarjeta({ children }) {

  // retorna un contenedor con estilo de tarjeta
  // dentro se renderiza el contenido que se le pase como hijo
  return <View style={estilos.card}>{children}</View>;
}

// estilos
const estilos = StyleSheet.create({
  card: {
    backgroundColor: colores.tarjeta,
    padding: 15,
    borderRadius: 15,
    marginVertical: 5,
    elevation: 3
  }
});