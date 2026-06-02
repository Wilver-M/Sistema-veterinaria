import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { colores } from '../estilos/colores';

export default function Cuenta({ navigation }) {

  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    cargarUsuario();
  }, []);
  const cargarUsuario = async () => {

    const datos = await AsyncStorage.getItem('usuario');

    if (datos) {
      setUsuario(JSON.parse(datos));
    }
  };

  const cerrarSesion = async () => {

    await AsyncStorage.removeItem('usuario');

    navigation.replace('Login');
  };
  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.titulo}>Mi Cuenta</Text>

        <Text style={styles.texto}>
          Nombre: {usuario?.nombre}
        </Text>

        <Text style={styles.texto}>
          Correo: {usuario?.correo}
        </Text>

        <Text style={styles.texto}>
          Rol: {usuario?.rol}
        </Text>
        {
          usuario?.rol === 'admin' && (
            <View style={styles.adminBox}>
              <Text style={styles.adminTexto}>
                Panel de Administrador Activo
              </Text>
            </View>
          )
        }

        <TouchableOpacity
          style={styles.boton}
          onPress={cerrarSesion}
        >
          <Text style={styles.textoBoton}>
            Cerrar Sesion
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colores.fondo,
    justifyContent: 'center',
    padding: 20
  },

  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 20,
    elevation: 5
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colores.verdeazulado,
    marginBottom: 20
  },

  texto: {
    fontSize: 17,
    marginBottom: 12,
    color: colores.texto
  },

  boton: {
    marginTop: 25,
    backgroundColor: colores.verdeclaro,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center'
  },
textoBoton: {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 16
},
});