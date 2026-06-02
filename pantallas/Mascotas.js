import React, {
  useContext,
  useState
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Platform
} from 'react-native';

import DateTimePicker
from '@react-native-community/datetimepicker';

import { ContextoGlobal }
from '../datos/ContextoGlobal';

import { colores }
from '../estilos/colores';

// componente principal
export default function Mascotas() {

  // contexto global
  const {
    mascotas,
    setMascotas
  } = useContext(ContextoGlobal);

  // estados formulario
  const [nombre, setNombre] =
    useState('');

  const [tipo, setTipo] =
    useState('Perro');

  const [raza, setRaza] =
    useState('');

  const [sexo, setSexo] =
    useState('Macho');

  const [peso, setPeso] =
    useState('');

  const [
    fechaNacimiento,
    setFechaNacimiento
  ] = useState(new Date());

  const [
    vacunasAplicadas,
    setVacunasAplicadas
  ] = useState('');

  const [
    vacunasPendientes,
    setVacunasPendientes
  ] = useState('');

  const [alergias, setAlergias] =
    useState('');

  const [
    observaciones,
    setObservaciones
  ] = useState('');

  const [color, setColor] =
    useState(colores.primario);

  // estados interfaz
  const [
    mostrarCalendario,
    setMostrarCalendario
  ] = useState(false);

  const [
    modoEdicion,
    setModoEdicion
  ] = useState(false);

  const [
    mascotaSeleccionada,
    setMascotaSeleccionada
  ] = useState(null);

  // colores disponibles
  const coloresMascota = [
    colores.primario,
    colores.verdeazulado,
    colores.verdeclaro,
    '#FD7E14',
    '#6F42C1',
    '#DC3545'
  ];

  // capitalizar texto
  const capitalizar = (texto) => {

    if (!texto) return '';

    return (
      texto.charAt(0).toUpperCase() +
      texto.slice(1)
    );
  };

  // calcular edad
  const calcularEdad = (fecha) => {

    const hoy = new Date();

    let edad =
      hoy.getFullYear() -
      fecha.getFullYear();

    const mes =
      hoy.getMonth() -
      fecha.getMonth();

    if (
      mes < 0 ||
      (
        mes === 0 &&
        hoy.getDate() < fecha.getDate()
      )
    ) {
      edad--;
    }

    return edad;
  };

  // emoji mascota
  const obtenerEmoji = (tipoAnimal) => {

    switch (tipoAnimal) {

      case 'Perro':
        return '🐶';

      case 'Gato':
        return '🐱';

      case 'Conejo':
        return '🐰';

      case 'Ave':
        return '🐦';

      default:
        return '🐾';
    }
  };

  // agregar mascota
  const agregarMascota = () => {

    if (!nombre.trim()) return;

    const nuevaMascota = {

      id: Date.now().toString(),

      nombre:
        capitalizar(nombre),

      tipo,

      raza:
        capitalizar(raza),

      sexo,

      peso,

      fechaNacimiento,

      vacunasAplicadas:
        vacunasAplicadas
          ? vacunasAplicadas
              .split(',')
              .map(v =>
                capitalizar(v.trim())
              )
          : [],

      vacunasPendientes:
        vacunasPendientes
          ? vacunasPendientes
              .split(',')
              .map(v =>
                capitalizar(v.trim())
              )
          : [],

      alergias:
        capitalizar(alergias),

      observaciones:
        capitalizar(observaciones),

      color
    };

    setMascotas([
      ...mascotas,
      nuevaMascota
    ]);

    limpiar();
  };

  // seleccionar mascota
  const seleccionarMascota = (m) => {

    setModoEdicion(true);

    setMascotaSeleccionada(m);

    setNombre(m.nombre);

    setTipo(m.tipo);

    setRaza(m.raza);

    setSexo(m.sexo);

    setPeso(m.peso);

    setFechaNacimiento(
      new Date(m.fechaNacimiento)
    );

    setVacunasAplicadas(
      m.vacunasAplicadas.join(',')
    );

    setVacunasPendientes(
      m.vacunasPendientes.join(',')
    );

    setAlergias(m.alergias);

    setObservaciones(
      m.observaciones
    );

    setColor(m.color);
  };

  // editar mascota
  const editarMascota = () => {

    const nuevasMascotas =
      mascotas.map(m =>

        m.id === mascotaSeleccionada.id
          ? {

              ...m,

              nombre:
                capitalizar(nombre),

              tipo,

              raza:
                capitalizar(raza),

              sexo,

              peso,

              fechaNacimiento,

              vacunasAplicadas:
                vacunasAplicadas
                  .split(',')
                  .map(v =>
                    capitalizar(v.trim())
                  ),

              vacunasPendientes:
                vacunasPendientes
                  .split(',')
                  .map(v =>
                    capitalizar(v.trim())
                  ),

              alergias:
                capitalizar(alergias),

              observaciones:
                capitalizar(
                  observaciones
                ),

              color
            }

          : m
      );

    setMascotas(
      nuevasMascotas
    );

    limpiar();
  };

  // eliminar mascota
  const eliminarMascota = (id) => {

    const nuevasMascotas =
      mascotas.filter(
        m => m.id !== id
      );

    setMascotas(
      nuevasMascotas
    );
  };

  // limpiar formulario
  const limpiar = () => {

    setNombre('');

    setTipo('Perro');

    setRaza('');

    setSexo('Macho');

    setPeso('');

    setFechaNacimiento(
      new Date()
    );

    setVacunasAplicadas('');

    setVacunasPendientes('');

    setAlergias('');

    setObservaciones('');

    setColor(
      colores.primario
    );

    setModoEdicion(false);

    setMascotaSeleccionada(null);
  };

  // render mascota
  const renderMascota = ({ item }) => (

    <TouchableOpacity
      style={[
        estilos.tarjeta,
        {
          borderLeftColor:
            item.color
        }
      ]}
      onPress={() =>
        seleccionarMascota(item)
      }
    >

      <View style={estilos.headerMascota}>

        <Text style={estilos.emoji}>
          {obtenerEmoji(item.tipo)}
        </Text>

        <View>

          <Text style={estilos.nombre}>
            {item.nombre}
          </Text>

          <Text style={estilos.subtexto}>
            {item.tipo} • {item.raza}
          </Text>

        </View>

      </View>

      <Text>
        Edad:
        {' '}
        {calcularEdad(
          new Date(item.fechaNacimiento)
        )}
        {' '}
        años
      </Text>

      <Text>
        Sexo:
        {' '}
        {item.sexo}
      </Text>

      <Text>
        Peso:
        {' '}
        {item.peso} kg
      </Text>

      <TouchableOpacity
        style={estilos.botonEliminar}
        onPress={() =>
          eliminarMascota(item.id)
        }
      >
        <Text style={estilos.textoBoton}>
          Eliminar
        </Text>
      </TouchableOpacity>

    </TouchableOpacity>
  );

  return (

    <ScrollView style={estilos.container}>

      <Text style={estilos.titulo}>
        Mascotas
      </Text>

      <TextInput
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={estilos.input}
      />

      <Text style={estilos.label}>
        Tipo de animal
      </Text>

      <View style={estilos.tiposContainer}>

        {[
          'Perro',
          'Gato',
          'Conejo',
          'Ave'
        ].map(animal => (

          <TouchableOpacity
            key={animal}
            style={[
              estilos.tipoBoton,

              tipo === animal &&
              estilos.tipoActivo
            ]}
            onPress={() =>
              setTipo(animal)
            }
          >

            <Text>
              {animal}
            </Text>

          </TouchableOpacity>

        ))}

      </View>

      <Text style={estilos.label}>
  Sexo
</Text>

<View style={estilos.tiposContainer}>

  {['Macho', 'Hembra'].map(opcion => (

    <TouchableOpacity
      key={opcion}
      style={[
        estilos.tipoBoton,

        sexo === opcion &&
        estilos.tipoActivo
      ]}
      onPress={() =>
        setSexo(opcion)
      }
    >

      <Text>
        {opcion === 'Macho'
          ? '♂️ Macho'
          : '♀️ Hembra'}
      </Text>

    </TouchableOpacity>

  ))}

</View>

      <TextInput
        placeholder="Raza"
        value={raza}
        onChangeText={setRaza}
        style={estilos.input}
      />

      <TextInput
        placeholder="Peso"
        value={peso}
        keyboardType="numeric"
        onChangeText={setPeso}
        style={estilos.input}
      />

      <Text style={estilos.label}>
        Fecha de nacimiento
      </Text>

      <TouchableOpacity
        style={estilos.fechaBoton}
        onPress={() =>
          setMostrarCalendario(true)
        }
      >
        <Text>
          {fechaNacimiento.toLocaleDateString()}
        </Text>
      </TouchableOpacity>

      {mostrarCalendario && (

        <DateTimePicker
          value={fechaNacimiento}
          mode="date"
          display={
            Platform.OS === 'ios'
              ? 'spinner'
              : 'default'
          }
          maximumDate={new Date()}
          onChange={(e, fecha) => {

            setMostrarCalendario(false);

            if (fecha) {
              setFechaNacimiento(fecha);
            }
          }}
        />

      )}

      <Text style={estilos.label}>
        Color identificador
      </Text>

      <View style={estilos.coloresContainer}>

        {coloresMascota.map(c => (

          <TouchableOpacity
            key={c}
            style={[
              estilos.color,
              {
                backgroundColor: c
              },

              color === c &&
              estilos.colorActivo
            ]}
            onPress={() =>
              setColor(c)
            }
          />

        ))}

      </View>

      <TouchableOpacity
        style={[
          estilos.botonGuardar,
          {
            backgroundColor: color
          }
        ]}
        onPress={
          modoEdicion
            ? editarMascota
            : agregarMascota
        }
      >

        <Text style={estilos.textoBoton}>

          {modoEdicion
            ? 'Guardar cambios'
            : 'Agregar mascota'}

        </Text>

      </TouchableOpacity>

      <FlatList
        data={mascotas}
        keyExtractor={(item) => item.id}
        renderItem={renderMascota}
        scrollEnabled={false}
      />

    </ScrollView>
  );
}

// estilos
const estilos = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colores.fondo
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
    color: colores.texto
  },

  input: {
    backgroundColor: colores.tarjeta,
    padding: 14,
    borderRadius: 14,
    marginBottom: 10
  },

  label: {
    marginBottom: 8,
    marginTop: 5,
    fontWeight: 'bold',
    color: colores.texto
  },

  tiposContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10
  },

  tipoBoton: {
    backgroundColor: '#EAEAEA',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginRight: 10,
    marginBottom: 10
  },

  tipoActivo: {
    backgroundColor: '#BDE0FE'
  },

  fechaBoton: {
    backgroundColor: colores.tarjeta,
    padding: 14,
    borderRadius: 14,
    marginBottom: 10
  },

  coloresContainer: {
    flexDirection: 'row',
    marginBottom: 15
  },

  color: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10
  },

  colorActivo: {
    borderWidth: 3,
    borderColor: '#000'
  },

  botonGuardar: {
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15
  },

  textoBoton: {
    color: '#fff',
    fontWeight: 'bold'
  },

  tarjeta: {
    backgroundColor: colores.tarjeta,
    marginTop: 15,
    padding: 15,
    borderRadius: 20,
    borderLeftWidth: 8
  },

  headerMascota: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },

  emoji: {
    fontSize: 42,
    marginRight: 15
  },

  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colores.texto
  },

  subtexto: {
    color: colores.subtitulo
  },

  botonEliminar: {
    backgroundColor: '#DC3545',
    marginTop: 15,
    padding: 10,
    borderRadius: 12,
    alignItems: 'center'
  }

});