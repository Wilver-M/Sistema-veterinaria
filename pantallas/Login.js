import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

import Logo from '../componentes/Logo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colores } from '../estilos/colores';
import { usuarios } from '../auth/usuarios';

export default function Login({ navigation }) {


  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  const iniciarSesion = async () => {

    if (!correo || !password) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }

    const usuario = usuarios.find(
      u => u.correo === correo && u.password === password
    );
    if (!usuario) {
      Alert.alert('Acceso denegado', 'Correo o contraseña incorrectos');
      return;
    }
    
    await AsyncStorage.setItem('usuario', JSON.stringify(usuario));

    navigation.replace('Principal');
  };

  return (
    
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.card}>

        <Text style={styles.titulo}>Veterinarias Unidas</Text>
        <Logo/>
        <Text style={styles.subtitulo}>Iniciar Sesion</Text>
        <TextInput
          placeholder="Correo electrónico"
          placeholderTextColor="#888"
          style={styles.input}
          value={correo}
          onChangeText={setCorreo}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          placeholder="Contraseña"
          placeholderTextColor="#888"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TouchableOpacity
          style={styles.boton}
          onPress={iniciarSesion}
        >
          <Text style={styles.textoBoton}>Ingresar</Text>
        </TouchableOpacity>

        

      </View>
    </KeyboardAvoidingView>
  );
  }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colores.fondo,
    justifyContent: 'center',
    padding: 25
  },

  card: {
    backgroundColor: colores.tarjeta,
    borderRadius: 25,
    padding: 25,
    elevation: 5
  },

  titulo: {
    fontSize: 23,
    fontWeight: 'bold',
    color: colores.verdeazulado,
    textAlign: 'center'
  },
  subtitulo: {
    fontSize: 18,
    color: colores.verdeclaro,
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 25
  },

  input: {
    backgroundColor: '#F0F4F8',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    color: colores.texto
  },
  boton: {
    backgroundColor: colores.verdeclaro,
    padding: 15,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 10
  },

  textoBoton: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold'
  }
});