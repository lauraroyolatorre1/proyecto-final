import React from 'react';

/**
 * Lista de usuarios
 * @param {Array} usuarios - contiene el id, nombre, apellidos, urlImagen y fechaNacimiento
 * @param {string} mensajeVacio - Mensaje informativo cuando no se han cargado los datos
 */
export function ListaUsuarios({
  usuarios = [],
  mensajeVacio = 'Pulsa el botón "Mostrar usuarios" para cargar los datos de la clase.'
}) {
  if (!usuarios || usuarios.length === 0) {
    return <p className="mensaje-estado">{mensajeVacio}</p>;
  }

  return (
    <ul className="lista-usuarios">
      {usuarios.map((u) => (
        <li key={u.id} className="tarjeta-usuario">
          <img
            src={u.urlImagen}
            alt={`Fotografía de ${u.nombre} ${u.apellidos}`}
            className="avatar-usuario"
            width="56"
            height="56"
          />
          <div className="info-usuario">
            <strong>{u.nombre} {u.apellidos} -</strong>
            <span>Fecha de nacimiento: {u.fechaNacimiento} - </span>
            <span>Email: {u.email}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}