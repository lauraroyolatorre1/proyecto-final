import { useState } from 'react';
/**
 * Usamos useState para poder gestionar el estado y realizar la petición Get a la API
 * @param {string} urlApi , se trata de la API de usuarios valor por defecto localhost:3000
 * @returns {Object}, es el estado de los usuarios, indicador de carga, error y función disparadora
 */
export function useUsuariosApi(urlApi = 'http://localhost:3000/api/usuarios') {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  function cargarUsuarios() {
    setCargando(true);
    setError(null);

    fetch(urlApi)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Error HTTP: ${res.status}`);
        }
        return res.json();
      })
      .then((datos) => {
        setUsuarios(datos);
      })
      .catch((err) => {
        setError('No se pudieron cargar los usuarios. Verifica que el servidor API esté activo.');
        console.error(err);
      })
      .finally(() => {
        setCargando(false);
      });
  }

  return { usuarios, cargando, error, cargarUsuarios };
}