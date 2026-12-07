import React from 'react';

/** 
 * Componente reutilizable para el botón de acción de carga de usuarios
 * @param {Function} onCargar - Función que se ejecuta al hacer clic
 * @param {string} texto - Texto visible del botón
 * @param {boolean} cargando - Estado de la carga 
 */
export function BotonCargar({
  onCargar = () => {},
  texto = 'Mostrar usuarios',
  cargando = false
}) {
  return (
    <button
      type="button"
      className="btn-cargar"
      onClick={onCargar}
      disabled={cargando}
      aria-busy={cargando}
    >
      {cargando ? 'Cargando usuarios...' : texto}
    </button>
  );
}