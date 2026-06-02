import React from 'react';
import { View, Text } from 'react-native';

// componente que representa una tarjeta simple de una mascota
// recibe un objeto mascota como propiedad
export default function TarjetaMascota({ mascota }) {

  // retorna una vista que muestra informacion basica de la mascota
  return (
    <View>

      {/* muestra el nombre de la mascota */}
      <Text>{mascota.nombre}</Text>

      {/* muestra la edad de la mascota junto con un texto adicional */}
      <Text>{mascota.edad} años</Text>

    </View>
  );
}