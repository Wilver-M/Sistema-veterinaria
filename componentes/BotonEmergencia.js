import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';

// funcion que se ejecuta al presionar el boton
// muestra una alerta con las opciones cancelar o confirmar
const confirmar = () => {
  Alert.alert(
    "Emergencia",
    "¿Confirmas solicitar una ambulancia veterinaria?",
    [
      { text: "Cancelar" },

      // simula la solicitud de ambulancia mostrando un mensaje en consola
      { text: "Confirmar", onPress: () => console.log("🚑 Ambulancia") }
    ]
  );
};

// componente que representa el boton flotante de emergencia
// al presionarlo ejecuta la funcion confirmar
export default function BotonEmergencia() {
  return (
    <TouchableOpacity style={estilos.boton} onPress={confirmar}>
      <Text style={estilos.texto}>🚑</Text>
    </TouchableOpacity>
  );
}

// estilos
const estilos = StyleSheet.create({
  boton: {
    position: 'absolute',
    bottom: 120,
    alignSelf: 'center',
    backgroundColor: 'red',
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center'
  },
  texto: { color: '#fff', fontSize: 28 }
});