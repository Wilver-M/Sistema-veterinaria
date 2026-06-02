import React, { useContext, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { ContextoGlobal } from '../datos/ContextoGlobal';

// componente
export default function CalendarioHorizontal() {

  const {
    actividades,
    mascotas
  } = useContext(ContextoGlobal);

  const [actividadSeleccionada,
    setActividadSeleccionada] = useState(null);

  // genera dias
  const generarDias = () => {

  const hoy = new Date();

  const dias = [];

  for (let i = -3; i <= 3; i++) {

    const fecha = new Date();

    fecha.setDate(hoy.getDate() + i);

    // obtener fecha local correctamente
    const año = fecha.getFullYear();

    const mes = String(
      fecha.getMonth() + 1
    ).padStart(2, '0');

    const dia = String(
      fecha.getDate()
    ).padStart(2, '0');

    const fechaTexto =
      `${año}-${mes}-${dia}`;

    const actividad =
      actividades.find(
        a => a.fecha === fechaTexto
      );

    const mascota =
      mascotas.find(
        m => m.id === actividad?.mascotaId
      );

    dias.push({
      fecha,
      texto: fecha.getDate(),
      esHoy: i === 0,
      actividad,
      mascota
    });
  }

  return dias;
};

  const dias = generarDias();

  return (
    <View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
      >

        {dias.map((d, i) => (

          <TouchableOpacity
            key={i}
            style={[
              estilos.dia,

              d.actividad && {
                backgroundColor:
                  d.mascota?.color
              }
            ]}
            onPress={() =>
              setActividadSeleccionada(d.actividad)
            }
          >

            <Text
              style={{
                color:
                  d.actividad
                    ? '#fff'
                    : '#000'
              }}
            >
              {d.esHoy ? 'Hoy' : d.texto}
            </Text>

          </TouchableOpacity>

        ))}

      </ScrollView>

      <View style={estilos.actividadContainer}>

        <Text style={estilos.actividadTexto}>

          {actividadSeleccionada
            ? `${actividadSeleccionada.titulo}`
            : 'Sin actividades'}

        </Text>

      </View>

    </View>
  );
}

const estilos = StyleSheet.create({

  dia: {
    width: 70,
    height: 70,
    margin: 5,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ddd'
  },

  actividadContainer: {
    marginTop: 10,
    alignItems: 'center'
  },

  actividadTexto: {
    fontSize: 16,
    fontWeight: 'bold'
  }

});