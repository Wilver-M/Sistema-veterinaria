import React, {
  createContext,
  useState,
  useEffect
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

export const ContextoGlobal = createContext();

export default function ProveedorGlobal({ children }) {

  const [usuario, setUsuario] = useState('Steban');

  const [mascotas, setMascotas] = useState([]);

  const [actividades, setActividades] = useState([]);

  const [cargando, setCargando] = useState(true);

  // cargar datos
  useEffect(() => {

    const cargarDatos = async () => {

      try {

        const mascotasGuardadas =
          await AsyncStorage.getItem('mascotas');

        const actividadesGuardadas =
          await AsyncStorage.getItem('actividades');

        if (mascotasGuardadas) {
          setMascotas(
            JSON.parse(mascotasGuardadas)
          );
        }

        if (actividadesGuardadas) {
          setActividades(
            JSON.parse(actividadesGuardadas)
          );
        }

      } catch (error) {

        console.log(error);

      } finally {

        setCargando(false);
      }
    };

    cargarDatos();

  }, []);

  // guardar mascotas
  useEffect(() => {

    if (!cargando) {

      AsyncStorage.setItem(
        'mascotas',
        JSON.stringify(mascotas)
      );
    }

  }, [mascotas]);

  // guardar actividades
  useEffect(() => {

    if (!cargando) {

      AsyncStorage.setItem(
        'actividades',
        JSON.stringify(actividades)
      );
    }

  }, [actividades]);

  return (

    <ContextoGlobal.Provider
      value={{

        usuario,
        setUsuario,

        mascotas,
        setMascotas,

        actividades,
        setActividades

      }}
    >

      {children}

    </ContextoGlobal.Provider>
  );
}