import React, {
  useContext,
  useEffect
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';

import { Ionicons }
from '@expo/vector-icons';

import {
  useNavigation
} from '@react-navigation/native';

import { ContextoGlobal }
from '../datos/ContextoGlobal';

import CalendarioHorizontal
from '../componentes/CalendarioHorizontal';

import Logo
from '../componentes/Logo';

import Tarjeta
from '../componentes/Tarjeta';

import { colores }
from '../estilos/colores';

export default function Inicio() {

  const navigation =
    useNavigation();

  const {
    usuario,
    actividades,
    setActividades,
    mascotas
  } = useContext(ContextoGlobal);

  const ahora = new Date();

  const hoy =
    ahora.toISOString().split('T')[0];

  const actividadesHoy =
    actividades.filter(
      a => a.fecha === hoy
    );

  // =========================
  // confirmar cita
  // =========================
  const confirmarCita = (id) => {

    const nuevas =
      actividades.map(a =>

        a.id === id
          ? {
              ...a,
              confirmada: true
            }
          : a
      );

    setActividades(nuevas);
  };

  // =========================
  // cancelar cita
  // =========================
  const cancelarCita = (id) => {

    Alert.alert(
      'Cancelar cita',
      '¿Seguro que deseas cancelar esta cita?',
      [
        {
          text: 'No',
          style: 'cancel'
        },

        {
          text: 'Sí, cancelar',
          style: 'destructive',

          onPress: () => {

            const nuevas =
              actividades.filter(
                a => a.id !== id
              );

            setActividades(nuevas);
          }
        }
      ]
    );
  };

  // =========================
  // eliminar citas vencidas
  // =========================
  useEffect(() => {

    const nuevasActividades =
      actividades.filter(a => {

        if (a.confirmada) {
          return true;
        }

        const fechaCita =
          new Date(
            `${a.fecha}T${a.hora}:00`
          );

        const diferencia =
          (fechaCita - ahora)
          / (1000 * 60 * 60);

        return diferencia > 24;
      });

    if (
      nuevasActividades.length !==
      actividades.length
    ) {

      setActividades(
        nuevasActividades
      );
    }

  }, []);

  // =========================
  // citas pendientes
  // =========================
  const citasPendientes =
    actividades.filter(a => {

      if (a.confirmada) {
        return false;
      }

      const fechaCita =
        new Date(
          `${a.fecha}T${a.hora}:00`
        );

      const diferencia =
        (fechaCita - ahora)
        / (1000 * 60 * 60);

      return (
        diferencia <= 24 &&
        diferencia > 0
      );
    });

  return (

    <ScrollView
      style={estilos.container}
    >

      {/* Header */}
      <View style={estilos.header}>

        <Logo />

        <TouchableOpacity
          style={estilos.botonCuenta}
          onPress={() =>
            navigation.navigate('Cuenta')
          }
        >

          <Ionicons
            name="person"
            size={22}
            color="#fff"
          />

        </TouchableOpacity>

      </View>

      <Text style={estilos.saludo}>
        Hola, {usuario} 👋
      </Text>

      {/* tarjeta resumen */}
      <Tarjeta>

        <Text style={estilos.sub}>

          {actividadesHoy.length > 0
            ? `Hoy tienes ${actividadesHoy.length} citas`
            : 'No tienes citas hoy'}

        </Text>

      </Tarjeta>

      {/* alertas */}
      {citasPendientes.length > 0 && (

        <View style={estilos.alertasContainer}>

          <Text style={estilos.alertaTitulo}>
            Confirmaciones pendientes
          </Text>

          {citasPendientes.map((cita) => {

            const mascota =
              mascotas.find(
                m =>
                m.id ===
                cita.mascotaId
              );

            return (

              <View
                key={cita.id}
                style={estilos.alerta}
              >

                <View style={{ flex: 1 }}>

                  <Text style={estilos.alertaTexto}>
                    {cita.titulo}
                  </Text>

                  <Text style={estilos.alertaSub}>
                    Mascota:
                    {' '}
                    {mascota?.nombre}
                  </Text>

                  <Text style={estilos.alertaSub}>
                    Fecha:
                    {' '}
                    {cita.fecha}
                  </Text>

                  <Text style={estilos.alertaSub}>
                    Hora:
                    {' '}
                    {cita.hora}
                  </Text>

                  <Text style={estilos.alertaSub}>
                    Médico:
                    {' '}
                    {cita.medico}
                  </Text>

                </View>

                <View>

                  <TouchableOpacity
                    style={
                      estilos.botonConfirmar
                    }
                    onPress={() =>
                      confirmarCita(
                        cita.id
                      )
                    }
                  >

                    <Text
                      style={
                        estilos.textoBoton
                      }
                    >
                      Confirmar
                    </Text>

                  </TouchableOpacity>

                  <TouchableOpacity
                    style={
                      estilos.botonCancelar
                    }
                    onPress={() =>
                      cancelarCita(
                        cita.id
                      )
                    }
                  >

                    <Text
                      style={
                        estilos.textoBoton
                      }
                    >
                      Cancelar
                    </Text>

                  </TouchableOpacity>

                </View>

              </View>
            );
          })}

        </View>

      )}

      <CalendarioHorizontal />

      <View style={{ height: 30 }} />

    </ScrollView>
  );
}

const estilos = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colores.fondo
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  botonCuenta: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: colores.verdeazulado,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4
  },

  saludo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colores.verdeazulado,
    marginBottom: 10,
    marginTop: 10
  },

  sub: {
    marginBottom: 10,
    color: colores.subtitulo,
    fontSize: 16
  },

  alertasContainer: {
    marginBottom: 20
  },

  alertaTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.verdeazulado,
    marginBottom: 10
  },

  alerta: {
    backgroundColor: '#FFF3CD',
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 6,
    borderLeftColor: '#FFC107'
  },

  alertaTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colores.texto
  },

  alertaSub: {
    color: colores.subtitulo,
    marginTop: 2
  },

  botonConfirmar: {
    backgroundColor: colores.verdeclaro,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    alignItems: 'center'
  },

  botonCancelar: {
    backgroundColor: '#DC3545',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginTop: 8,
    alignItems: 'center'
  },

  textoBoton: {
    color: '#fff',
    fontWeight: 'bold'
  }

});