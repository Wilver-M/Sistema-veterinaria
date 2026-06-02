import React, {
  useContext,
  useState
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  Alert
} from 'react-native';

import {
  ContextoGlobal
} from '../datos/ContextoGlobal';

import {
  usuarios
} from '../auth/usuarios';

import {
  colores
} from '../estilos/colores';

export default function Calendario() {

  const {
    mascotas,
    actividades,
    setActividades
  } = useContext(ContextoGlobal);

  const hoy = new Date();

  const [mesActual,
    setMesActual] = useState(
      hoy.getMonth()
    );

  const [añoActual,
    setAñoActual] = useState(
      hoy.getFullYear()
    );

  const [diaSeleccionado,
    setDiaSeleccionado] = useState(null);

  const [modalVisible,
    setModalVisible] = useState(false);

  const [mascotaSeleccionada,
    setMascotaSeleccionada] = useState(null);

  const [tipoActividad,
    setTipoActividad] = useState('Consulta');

  const [hora,
    setHora] = useState('09:00');

  const [medicoSeleccionado,
    setMedicoSeleccionado] = useState(null);

  // médicos
  const medicos =
    usuarios.filter(
      u => u.rol === 'medico'
    );

  // tipos
  const tiposActividades = [
    'Consulta',
    'Vacunación',
    'Baño',
    'Corte',
    'Control',
    'Cirugía',
    'Esterilización',
    'Desparasitación'
  ];

  // horas
  const horasDisponibles = [
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00'
  ];

  // duración por tipo
  const duracionCita = {
    Consulta: 1,
    Vacunación: 1,
    Baño: 1,
    Corte: 1,
    Control: 1,
    Cirugía: 3,
    Esterilización: 2,
    Desparasitación: 1
  };
  const puedeRealizarActividad = (medico, actividad) => {
    if (!medico) return false;

    const especialidades = medico.especialidades || [];

    // admin o "Todas"
    if (especialidades.includes('Todas')) return true;

    // todos pueden consulta
    if (actividad === 'Consulta') return true;

    return especialidades.includes(actividad);
  };

  // días semana
  const diasSemana = [
    'L',
    'M',
    'M',
    'J',
    'V',
    'S',
    'D'
  ];

  // cambiar mes
  const cambiarMes = (direccion) => {

    let nuevoMes =
      mesActual + direccion;

    let nuevoAño =
      añoActual;

    if (nuevoMes < 0) {
      nuevoMes = 11;
      nuevoAño--;
    }

    if (nuevoMes > 11) {
      nuevoMes = 0;
      nuevoAño++;
    }

    setMesActual(nuevoMes);
    setAñoActual(nuevoAño);
  };

  // abrir día
  const seleccionarDia = (dia) => {

    const fechaSeleccionada =
      new Date(
        añoActual,
        mesActual,
        dia
      );

    fechaSeleccionada.setHours(0,0,0,0);

    const fechaHoy =
      new Date();

    fechaHoy.setHours(0,0,0,0);

    if (
      fechaSeleccionada < fechaHoy
    ) {

      Alert.alert(
        'Fecha inválida',
        'No puedes registrar citas en fechas pasadas.'
      );

      return;
    }

    setDiaSeleccionado(dia);
    setModalVisible(true);
  };

  // cerrar modal
  const cerrarFormulario = () => {

    setModalVisible(false);

    setMascotaSeleccionada(null);

    setMedicoSeleccionado(null);

    setTipoActividad('Consulta');

    setHora('09:00');
  };

  // verificar disponibilidad
const medicoDisponible = (medico) => {

  // primero validamos si puede hacer ese tipo de actividad
  if (!puedeRealizarActividad(medico, tipoActividad)) {
    return false;
  }

  const fechaCompleta =
    `${añoActual}-${String(
      mesActual + 1
    ).padStart(2, '0')}-${String(
      diaSeleccionado
    ).padStart(2, '0')}`;

  const horaSeleccionada =
    parseInt(hora.split(':')[0]);

  return !actividades.some(a => {

    if (
      a.fecha !== fechaCompleta ||
      a.medico !== medico.nombre
    ) {
      return false;
    }

    const inicioExistente =
      parseInt(a.hora.split(':')[0]);

    const duracionExistente =
      duracionCita[a.titulo] || 1;

    const finExistente =
      inicioExistente + duracionExistente;

    const duracionNueva =
      duracionCita[tipoActividad] || 1;

    const finNueva =
      horaSeleccionada + duracionNueva;

    return (
      horaSeleccionada < finExistente &&
      finNueva > inicioExistente
    );
  });
};

  // guardar
  const guardarActividad = () => {

    if (
      !mascotaSeleccionada ||
      !medicoSeleccionado
    ) {

      Alert.alert(
        'Faltan datos',
        'Selecciona mascota y médico.'
      );

      return;
    }

    if (
      !medicoDisponible(
        medicoSeleccionado
      )
    ) {

      Alert.alert(
        'Médico ocupado',
        'Ese médico ya tiene una cita en ese horario.'
      );

      return;
    }

    const fechaCompleta =
      `${añoActual}-${String(
        mesActual + 1
      ).padStart(2, '0')}-${String(
        diaSeleccionado
      ).padStart(2, '0')}`;

    const nuevaActividad = {

      id: Date.now().toString(),

      mascotaId:
        mascotaSeleccionada.id,

      titulo:
        tipoActividad,

      fecha:
        fechaCompleta,

      hora,

      medico:
        medicoSeleccionado.nombre,

      confirmada: false
    };

    setActividades([
      ...actividades,
      nuevaActividad
    ]);

    Alert.alert(
      'Cita registrada',
      'La cita fue creada correctamente.'
    );

    cerrarFormulario();
  };

  // actividades por día
  const obtenerActividadesDia = (dia) => {

    const fechaCompleta =
      `${añoActual}-${String(
        mesActual + 1
      ).padStart(2, '0')}-${String(
        dia
      ).padStart(2, '0')}`;

    return actividades.filter(
      a => a.fecha === fechaCompleta
    );
  };

  // días del mes
  const diasEnMes =
    new Date(
      añoActual,
      mesActual + 1,
      0
    ).getDate();

  const primerDia =
    new Date(
      añoActual,
      mesActual,
      1
    ).getDay();

  const offset =
    primerDia === 0
      ? 6
      : primerDia - 1;

  const diasVacios =
    Array.from({
      length: offset
    });

  const diasMes =
    Array.from(
      { length: diasEnMes },
      (_, i) => i + 1
    );

  // nombre mes
  const nombreMes =
    new Date(
      añoActual,
      mesActual
    ).toLocaleString('es-PE', {
      month: 'long'
    });

  return (

    <ScrollView
      style={estilos.container}
      showsVerticalScrollIndicator={false}
    >

      {/* header */}
      <View style={estilos.header}>

        <TouchableOpacity
          onPress={() =>
            cambiarMes(-1)
          }
        >
          <Text style={estilos.flecha}>
            ◀
          </Text>
        </TouchableOpacity>

        <Text style={estilos.titulo}>
          {nombreMes} {añoActual}
        </Text>

        <TouchableOpacity
          onPress={() =>
            cambiarMes(1)
          }
        >
          <Text style={estilos.flecha}>
            ▶
          </Text>
        </TouchableOpacity>

      </View>

      {/* semana */}
      <View style={estilos.semanaContainer}>

        {diasSemana.map((d, i) => (

          <Text
            key={i}
            style={estilos.diaSemana}
          >
            {d}
          </Text>

        ))}

      </View>

      {/* calendario */}
      <View style={estilos.calendario}>

        {diasVacios.map((_, i) => (

          <View
            key={`vacio-${i}`}
            style={estilos.diaVacio}
          />

        ))}

        {diasMes.map((dia) => {

          const actividadesDia =
            obtenerActividadesDia(dia);

          const mascota =
            mascotas.find(
              m =>
                m.id ===
                actividadesDia[0]?.mascotaId
            );

          const esHoy =
            dia === hoy.getDate() &&
            mesActual === hoy.getMonth() &&
            añoActual === hoy.getFullYear();

          return (

            <TouchableOpacity
              key={dia}
              style={[

                estilos.dia,

                actividadesDia.length > 0 && {
                  backgroundColor:
                    mascota?.color ||
                    colores.primario
                },

                esHoy &&
                estilos.diaActual
              ]}
              onPress={() =>
                seleccionarDia(dia)
              }
            >

              <Text
                style={{
                  color:
                    actividadesDia.length > 0
                      ? '#fff'
                      : colores.texto,

                  fontWeight: 'bold',
                  fontSize: 18
                }}
              >
                {dia}
              </Text>

            </TouchableOpacity>
          );
        })}

      </View>

      {/* tarjetas */}
      <Text style={estilos.subtitulo}>
        Próximas citas
      </Text>

      {actividades.length === 0 && (

        <Text style={estilos.sinCitas}>
          Aún no hay citas registradas.
        </Text>

      )}

      {actividades.map((a) => {

        const mascota =
          mascotas.find(
            m => m.id === a.mascotaId
          );

        return (

          <View
            key={a.id}
            style={estilos.tarjetaCita}
          >

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between'
              }}
            >

              <Text style={estilos.citaTitulo}>
                {a.titulo}
              </Text>

              <Text style={estilos.citaHora}>
                {a.hora}
              </Text>

            </View>

            <Text style={estilos.citaTexto}>
              🐾 {mascota?.nombre}
            </Text>

            <Text style={estilos.citaTexto}>
              👨‍⚕️ {a.medico}
            </Text>

            <Text style={estilos.citaTexto}>
              📅 {a.fecha}
            </Text>

          </View>

        );
      })}

      {/* modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
      >

        <View style={estilos.modal}>

          <ScrollView
            style={estilos.modalContenido}
          >

            <Text style={estilos.modalTitulo}>
              Nueva cita veterinaria
            </Text>

            {/* mascota */}
            <Text style={estilos.label}>
              Mascota
            </Text>

            <ScrollView horizontal>

              {mascotas.map((m) => (

                <TouchableOpacity
                  key={m.id}
                  style={[
                    estilos.selector,
                    {
                      backgroundColor:
                        m.color
                    },

                    mascotaSeleccionada?.id ===
                    m.id &&
                    estilos.selectorActivo
                  ]}
                  onPress={() =>
                    setMascotaSeleccionada(m)
                  }
                >

                  <Text style={estilos.textoBlanco}>
                    {m.nombre}
                  </Text>

                </TouchableOpacity>

              ))}

            </ScrollView>

            {/* tipo */}
            <Text style={estilos.label}>
              Tipo de cita
            </Text>

            <View style={estilos.wrap}>

              {tiposActividades.map((tipo) => (

                <TouchableOpacity
                  key={tipo}
                  style={[
                    estilos.tipoBoton,

                    tipoActividad === tipo &&
                    estilos.tipoActivo
                  ]}
                  onPress={() =>
                    setTipoActividad(tipo)
                  }
                >

                  <Text>
                    {tipo}
                  </Text>

                </TouchableOpacity>

              ))}

            </View>

            {/* horas */}
            <Text style={estilos.label}>
              Hora
            </Text>

            <View style={estilos.wrap}>

              {horasDisponibles.map((h) => (

                <TouchableOpacity
                  key={h}
                  style={[
                    estilos.tipoBoton,

                    hora === h &&
                    estilos.tipoActivo
                  ]}
                  onPress={() =>
                    setHora(h)
                  }
                >

                  <Text>
                    {h}
                  </Text>

                </TouchableOpacity>

              ))}

            </View>

            {/* médicos */}
            <Text style={estilos.label}>
              Médico veterinario
            </Text>

            {medicos.map((m) => {

              const disponible =
                medicoDisponible(m);

              return (

                <TouchableOpacity
                  key={m.id}
                  disabled={!disponible}
                  style={[

                    estilos.medico,

                    medicoSeleccionado?.id ===
                    m.id &&
                    estilos.medicoActivo,

                    !disponible &&
                    estilos.medicoOcupado
                  ]}
                  onPress={() =>
                    setMedicoSeleccionado(m)
                  }
                >

                  <Text style={{
                    fontWeight: 'bold',
                    color:
                      !disponible
                        ? '#999'
                        : colores.texto
                  }}>
                    {m.nombre}
                  </Text>

                  {!disponible && (
                    <Text style={{
                      color: '#999',
                      marginTop: 4
                    }}>
                      No disponible
                    </Text>
                  )}

                </TouchableOpacity>

              );
            })}

            {/* citas */}
            <Text style={estilos.label}>
              Citas del día
            </Text>

            {obtenerActividadesDia(
              diaSeleccionado
            ).map((a) => {

              const mascota =
                mascotas.find(
                  m =>
                    m.id === a.mascotaId
                );

              return (

                <View
                  key={a.id}
                  style={estilos.cita}
                >

                  <Text style={{
                    fontWeight: 'bold'
                  }}>
                    {a.hora} • {a.titulo}
                  </Text>

                  <Text>
                    Mascota:
                    {' '}
                    {mascota?.nombre}
                  </Text>

                  <Text>
                    Médico:
                    {' '}
                    {a.medico}
                  </Text>

                </View>

              );
            })}

            {/* guardar */}
            <TouchableOpacity
              style={estilos.botonGuardar}
              onPress={guardarActividad}
            >

              <Text style={estilos.textoBlanco}>
                Guardar cita
              </Text>

            </TouchableOpacity>

            {/* cancelar */}
            <TouchableOpacity
              style={estilos.botonCancelar}
              onPress={cerrarFormulario}
            >

              <Text style={estilos.textoCancelar}>
                Cancelar y salir
              </Text>

            </TouchableOpacity>

          </ScrollView>

        </View>

      </Modal>

    </ScrollView>
  );
}

const estilos = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor:
      colores.fondo
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color:
      colores.verdeazulado,
    textTransform: 'capitalize'
  },

  flecha: {
    fontSize: 28,
    color:
      colores.verdeazulado
  },

  semanaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    marginBottom: 10
  },

  diaSemana: {
    width: '13%',
    textAlign: 'center',
    fontWeight: 'bold',
    color: colores.subtitulo,
    fontSize: 16
  },

  calendario: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  dia: {
    width: '13%',
    height: 75,
    borderRadius: 18,
    backgroundColor: '#fff',
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E5E5E5'
  },

  diaVacio: {
    width: '13%',
    height: 75,
    marginBottom: 12
  },

  diaActual: {
    borderWidth: 4,
    borderColor: '#FF3B30'
  },

  subtitulo: {
    marginTop: 20,
    marginBottom: 15,
    fontSize: 22,
    fontWeight: 'bold',
    color: colores.verdeazulado
  },

  sinCitas: {
    color: colores.subtitulo,
    textAlign: 'center',
    marginBottom: 20
  },

  tarjetaCita: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 2
  },

  citaTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.texto
  },

  citaHora: {
    color: colores.verdeazulado,
    fontWeight: 'bold'
  },

  citaTexto: {
    marginTop: 5,
    color: colores.subtitulo
  },

  modal: {
    flex: 1,
    backgroundColor:
      'rgba(0,0,0,0.5)',
    justifyContent: 'center'
  },

  modalContenido: {
    backgroundColor: '#fff',
    margin: 15,
    borderRadius: 25,
    padding: 20
  },

  modalTitulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color:
      colores.verdeazulado,
    marginBottom: 10
  },

  label: {
    marginTop: 18,
    marginBottom: 10,
    fontWeight: 'bold',
    fontSize: 16,
    color:
      colores.texto
  },

  selector: {
    padding: 14,
    borderRadius: 14,
    marginRight: 10
  },

  selectorActivo: {
    borderWidth: 3,
    borderColor: '#000'
  },

  textoBlanco: {
    color: '#fff',
    fontWeight: 'bold'
  },

  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  },

  tipoBoton: {
    backgroundColor: '#EFEFEF',
    padding: 12,
    borderRadius: 14,
    margin: 5
  },

  tipoActivo: {
    backgroundColor:
      colores.verdeclaro
  },

  medico: {
    backgroundColor: '#F2F2F2',
    padding: 16,
    borderRadius: 15,
    marginBottom: 10
  },

  medicoActivo: {
    backgroundColor: '#BDE0FE',
    borderWidth: 2,
    borderColor:
      colores.primario
  },

  medicoOcupado: {
    opacity: 0.5
  },

  cita: {
    backgroundColor: '#F5F5F5',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10
  },

  botonGuardar: {
    backgroundColor:
      colores.primario,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 25
  },

  botonCancelar: {
    backgroundColor: '#EEEEEE',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 30
  },

  textoCancelar: {
    color:
      colores.texto,
    fontWeight: 'bold'
  }

});