import React, { useState, useRef } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Modal
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { usuarios } from '../auth/usuarios';

import { colores } from '../estilos/colores';

// componente principal
export default function Chat() {

  // médicos
  const medicos =
    usuarios.filter(
      u => u.rol === 'medico'
    );

  // conversaciones
  const [conversaciones,
    setConversaciones] = useState([]);

  // chat activo
  const [chatActivo,
    setChatActivo] = useState(null);

  // mensaje actual
  const [mensaje,
    setMensaje] = useState('');

  // modal médicos
  const [modalVisible,
    setModalVisible] = useState(false);

  // referencia scroll
  const listaRef = useRef();

  // =========================
  // crear conversación
  // =========================
  const crearConversacion = (medico) => {

    const existente =
      conversaciones.find(
        c => c.medico.id === medico.id
      );

    // cerrar modal
    setModalVisible(false);

    // evitar chats duplicados
    if (existente) {

      setChatActivo(existente);

      return;
    }

    const nuevaConversacion = {

      id: Date.now().toString(),

      medico,

      mensajes: [
        {
          id: '1',

          texto:
            `Hola, soy el Dr. ${medico.nombre}. ¿Cómo puedo ayudarte con tu mascota?`,

          emisor: 'veterinario'
        }
      ]
    };

    setConversaciones([
      ...conversaciones,
      nuevaConversacion
    ]);

    setChatActivo(
      nuevaConversacion
    );
  };

  // =========================
  // enviar mensaje
  // =========================
  const enviarMensaje = () => {

    if (!mensaje.trim()) return;

    const nuevoMensaje = {

      id: Date.now().toString(),

      texto: mensaje,

      emisor: 'usuario'
    };

    const nuevasConversaciones =
      conversaciones.map(c => {

        if (c.id === chatActivo.id) {

          return {

            ...c,

            mensajes: [
              ...c.mensajes,
              nuevoMensaje
            ]
          };
        }

        return c;
      });

    setConversaciones(
      nuevasConversaciones
    );

    const actualizado =
      nuevasConversaciones.find(
        c => c.id === chatActivo.id
      );

    setChatActivo(actualizado);

    setMensaje('');

    setTimeout(() => {

      listaRef.current?.scrollToEnd({
        animated: true
      });

    }, 100);
  };

  // =========================
  // render mensajes
  // =========================
  const renderMensaje = ({ item }) => {

    const esUsuario =
      item.emisor === 'usuario';

    return (

      <View
        style={[
          estilos.mensaje,

          esUsuario
            ? estilos.usuario
            : estilos.veterinario
        ]}
      >

        <Text style={estilos.texto}>
          {item.texto}
        </Text>

      </View>
    );
  };

  // =========================
  // pantalla principal
  // =========================
  if (!chatActivo) {

    return (

      <View style={estilos.container}>

        {/* header */}
        <View style={estilos.headerPrincipal}>

          <Text style={estilos.titulo}>
            Chats veterinarios
          </Text>

        </View>

        {/* lista chats */}
        <FlatList
          data={conversaciones}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            padding: 15
          }}
          ListEmptyComponent={

            <View style={estilos.vacio}>

              <Ionicons
                name="chatbubbles-outline"
                size={90}
                color={colores.subtitulo}
              />

              <Text style={estilos.textoVacio}>
                No tienes conversaciones
              </Text>

              <Text style={estilos.subVacio}>
                Presiona el botón + para
                hablar con un veterinario
              </Text>

            </View>
          }
          renderItem={({ item }) => (

            <TouchableOpacity
              style={estilos.chatCard}
              onPress={() =>
                setChatActivo(item)
              }
            >

              <View style={estilos.avatar}>

                <Ionicons
                  name="medkit"
                  size={26}
                  color="#fff"
                />

              </View>

              <View style={{ flex: 1 }}>

                <Text style={estilos.nombreMedico}>
                  Dr. {item.medico.nombre}
                </Text>

                <Text
                  style={estilos.ultimoMensaje}
                  numberOfLines={1}
                >
                  {
                    item.mensajes[
                      item.mensajes.length - 1
                    ]?.texto
                  }
                </Text>

              </View>

            </TouchableOpacity>
          )}
        />

        {/* botón flotante */}
        <TouchableOpacity
          style={estilos.botonNuevo}
          onPress={() =>
            setModalVisible(true)
          }
        >

          <Ionicons
            name="add"
            size={34}
            color="#fff"
          />

        </TouchableOpacity>

        {/* modal médicos */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="fade"
        >

          <View style={estilos.overlay}>

            <View style={estilos.modal}>

              <View style={estilos.modalHeader}>

                <Text style={estilos.modalTitulo}>
                  Nuevo chat
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    setModalVisible(false)
                  }
                >

                  <Ionicons
                    name="close"
                    size={28}
                    color={colores.texto}
                  />

                </TouchableOpacity>

              </View>

              <Text style={estilos.modalSub}>
                Selecciona un veterinario
              </Text>

              <FlatList
                data={medicos}
                keyExtractor={(item) =>
                  item.id.toString()
                }
                renderItem={({ item }) => (

                  <TouchableOpacity
                    style={estilos.medicoCard}
                    onPress={() =>
                      crearConversacion(item)
                    }
                  >

                    <View style={estilos.avatarGrande}>

                      <Ionicons
                        name="medkit"
                        size={28}
                        color="#fff"
                      />

                    </View>

                    <View style={{ flex: 1 }}>

                      <Text style={estilos.nombreDoctor}>
                        Dr. {item.nombre}
                      </Text>

                      <Text style={estilos.especialidad}>
                        Veterinario disponible
                      </Text>

                    </View>

                    <Ionicons
                      name="chevron-forward"
                      size={24}
                      color={colores.subtitulo}
                    />

                  </TouchableOpacity>

                )}
              />

            </View>

          </View>

        </Modal>

      </View>
    );
  }

  // =========================
  // chat activo
  // =========================
  return (

    <KeyboardAvoidingView
      style={estilos.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >

      {/* header */}
      <View style={estilos.headerChat}>

        <TouchableOpacity
          onPress={() =>
            setChatActivo(null)
          }
        >

          <Ionicons
            name="arrow-back"
            size={28}
            color="#fff"
          />

        </TouchableOpacity>

        <View style={{ marginLeft: 15 }}>

          <Text style={estilos.nombreHeader}>
            Dr. {chatActivo.medico.nombre}
          </Text>

          <Text style={estilos.estado}>
            Veterinario disponible
          </Text>

        </View>

      </View>

      {/* mensajes */}
      <FlatList
        ref={listaRef}
        data={chatActivo.mensajes}
        keyExtractor={(item) => item.id}
        renderItem={renderMensaje}
        contentContainerStyle={{
          padding: 15
        }}
      />

      {/* input */}
      <View style={estilos.inputContainer}>

        <TextInput
          style={estilos.input}
          value={mensaje}
          onChangeText={setMensaje}
          placeholder="Escribe un mensaje..."
        />

        <TouchableOpacity
          style={estilos.botonEnviar}
          onPress={enviarMensaje}
        >

          <Ionicons
            name="send"
            size={20}
            color="#fff"
          />

        </TouchableOpacity>

      </View>

    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colores.fondo
  },

  // pantalla principal
  headerPrincipal: {
    padding: 20,
    paddingTop: 60
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colores.verdeazulado
  },

  vacio: {
    alignItems: 'center',
    marginTop: 140,
    paddingHorizontal: 30
  },

  textoVacio: {
    marginTop: 15,
    fontSize: 22,
    fontWeight: 'bold',
    color: colores.texto
  },

  subVacio: {
    marginTop: 10,
    textAlign: 'center',
    color: colores.subtitulo,
    fontSize: 15
  },

  chatCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 20,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center'
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: colores.verdeazulado,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14
  },

  nombreMedico: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colores.texto
  },

  ultimoMensaje: {
    marginTop: 4,
    color: colores.subtitulo
  },

  botonNuevo: {
    position: 'absolute',
    bottom: 30,
    right: 25,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colores.verdeazulado,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10
  },

  // modal
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 20
  },

  modal: {
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 20,
    maxHeight: '70%'
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  modalTitulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colores.verdeazulado
  },

  modalSub: {
    marginTop: 5,
    marginBottom: 20,
    color: colores.subtitulo,
    fontSize: 15
  },

  medicoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FB',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12
  },

  avatarGrande: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colores.verdeclaro,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },

  nombreDoctor: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colores.texto
  },

  especialidad: {
    marginTop: 4,
    color: colores.subtitulo
  },

  // chat activo
  headerChat: {
    backgroundColor: colores.verdeazulado,
    paddingTop: 55,
    paddingBottom: 18,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center'
  },

  nombreHeader: {
    color: '#fff',
    fontSize: 19,
    fontWeight: 'bold'
  },

  estado: {
    color: '#DFFFE2',
    marginTop: 2
  },

  mensaje: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 18,
    marginBottom: 10
  },

  usuario: {
    alignSelf: 'flex-end',
    backgroundColor: colores.verdeclaro
  },

  veterinario: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff'
  },

  texto: {
    color: colores.texto,
    fontSize: 16
  },

  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    alignItems: 'center'
  },

  input: {
    flex: 1,
    backgroundColor: '#F1F3F5',
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingVertical: 12
  },

  botonEnviar: {
    marginLeft: 10,
    backgroundColor: colores.verdeazulado,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center'
  }

});