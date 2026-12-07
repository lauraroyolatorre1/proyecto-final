import { useUsuariosApi, BotonCargar, ListaUsuarios } from 'componentes-usuarios-laura';
import './App.css';

/**
 * Componente principal de la app
 */
function App() {
  //Componente del hook de carga
  const { usuarios, cargando, error, cargarUsuarios } = useUsuariosApi('http://localhost:3000/api/usuarios');

  return (
    <main className="contenedor-app">
      <h1>Listado de usuarios</h1>

      {/* 2. Componente del botón de acción */}
      <BotonCargar
        onCargar={cargarUsuarios}
        texto="Mostrar usuarios"
        cargando={cargando}
      />

      {/* Mensaje si hay un fallo de conexión con la API */}
      {error && (
        <p role="alert" className="mensaje-error">
          {error}
        </p>
      )}

      {/* 3. Componente de la lista de usuarios */}
      <ListaUsuarios usuarios={usuarios} />
    </main>
  );
}

export default App;