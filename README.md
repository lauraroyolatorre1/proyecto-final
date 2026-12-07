EXPLICACIÓN DEL PROYECTO FINAL
Abrimos el proyecto en Visual Studio Code
![Apertura proyecto](apertura.png)

Parte 1. En primer lugar, he creado mi archivo api.js dentro de la carpeta Api, con un servidor HTTP nativo de Node.js. En la API he incluido un listado de todos los usuarios de mi aplicación en JSON con sus fechas de cumpleaños y nombres.
También he incluido un package.json con   "main": "api.js" y "type": "module", para poder arrancar el servidor con node .\api.js. 

![Comando node api.js](Comandonodeapi.png)

Parte 2.Tras ello, he creado la carpeta Usuarios en el cual usamos useState para poder guardar todos los datos que llegan desde la API. Así cuando se pulse el botón se lanza una petición se mostrará una lista con la imagen y la información básica del usuario.

De esta forma, al ejecutar la API, obtenemos en el navegador http://localhost:3000/api/usuarios con los datos de los usuarios en un JSON.
![JSON usuarios en el localhost](image-usuarios.png)

-El prototipado de la página en Figma:
He diseñado en Figama el prototipado de la aplicación en el que se mostrarán la lista de usuarios. He includio una interfaz sencilla para que el usuario navegue de forma sencilla en la cual al pulsar el botón se abre la lista de todos los usuarios. Por ello, he mantenido la misma estética en ambas páginas, simulando un navegador web con los datos de los usuarios. Los colores que he elegido facilitan la legibilidad y el contrate del texto por parte del usuario. Además, este listado está perfectamente estructurado con una foto circular, el nombre y apellidos y la fecha de nacimiento.

Enlace: https://www.figma.com/proto/LTowvxoGb9LDZPsBR9wnv1/Proyecto-final?node-id=0-1&t=I16HzdMpGPTZQNHJ-1
![Listado](listadoFigma.png)
Cuando pulsamos el botón aparece nuestro listado de Usuarios con la foto en el lado izquierdo. Si volvemos a pulsar el botón nos vuelve a redirigir a la misma página.
![Usuarios de Figma](UsuariosFigma.png)

Parte 3. Funcionamiento de la Aplicación:
Iniciamos la App de usuarios con el comando npm run dev. Así podemos visualizar la lista de usuarios que hemos creado en http://localhost:5173/ (Configuarción CORS, que permite se puedean hacer peticiones a la API aunque se ejecuten en diferentes puertos).
![Comandos App Usuarios](comando_app_usuarios.png)
![Listado de usuarios](listado.png)

Existe un error en la lista de usuarios, sino tenemos iniciada nuestra API. Por eso, lanza el siguiente error:
![Error Lista de usuarios](error.png)

Iniciamos la API utilizando el comando node .\api.js desde la propia carpeta de la API.
![Iniciamos la API](iniciamosAPI.png)

Al pulsar el botón se ejecuta fetch('http://localhost:3000/api/usuarios') y se renderiza la lista completa de la clase con sus datos correspondientes.
![Resultado lista usuarios](resultadoLista.png)

-Componentes de React: tenemos que incorporar diferentes funcionalidades,
1.Componente de carga de usuarios
2.Componente de botón de acción
3.Componente de la lista de usuarios

En primer lugar, el componente de carga de usuarios se ha desarrollado en useUsuariosApi.js, que gestiona la comunicación con la API. Con la función fetch() se realiza la petición y se controlan los diferentes estados de carga. Nos puede devolver los usuarios, el modo cargando si se está procesaando la petición, error, si hay algún porblema y cargarUsuarios que inicia la petición a la API. Para gestionar todo usamos useState, el hook de React que permite almacenar y actualizar el estado de un componente.
![fetch](fetch.png)

En segundo lugar, el componente del botón de acción permite iniciar la carga de usuarios y se gestiona mediante un evento onClick. Una vez el usuario pulsa el botón se ejecuta la función cargarUsuarios que se recibe medienate props.
![Código componente botón acción](botonAccion.png)

Por último, el componente de la lista de ususarios, ListaUsuarios, se encarga de representar los usuarios recibidos. Recibe el props en un array y recorre sus elementos para mostrar la información. No necesita hacer peticiones a la API ni modifica los datos recibidos, solo representa la información.
![Código componente lista de usuarios](codigoListaUsuarios.png)

El componente App.jsx es el punto de conexión de los elementos. Importa los componentes y utiliza el hook useUsuariosApi para obtener los datos y controlar el estado. Después pasa con el props la función de carga al botón y la lista de usuarios al componente ListaUsuarios. 

-Empaquetado de los componentes:
Una vez desarrollados los componentes, se han agrupado en un paquete independiente llamada paquete-usuarios la carpeta, que permite reutilizarlos en otros proyectos React sin tener que copiar de forma individual sus archivos.Utilizamos el comando npm pack para generar el archivo comprimido .tgz que contiene los archivos necesarios. Lo instalamos con npm install y la ruta del proyecto. Así lo podemos importar utilizando el nombre del paquete.

Parte 4. Comprobación de funcionamiento
Para demostrar el funcionamiento de l api vamos a añadir el campo email a todos los usuarios de la lista y a visualizar todos los cambios. Por ello, he añadido en Api.js el campo email en cada usuario, el JSON devuelto en /api/usuarios incluya el correo de cada estudiante. Volvemos a empaquetar la información con npm pack.
![Incorporación email](email.png)

En Usuarios he añadido {u.email} en el componente encargado de renderizar cada elemento de la lista. Tras recargar y pulsar el botón en http://localhost:5173, se comprobó en el navegador que el campo aparece correctamente en la lista sin errores.
Abrimos la API y podemos observar que se han actualizado los campos que se muestran en muestra aplicación, incluyendo el email.
![JSON email](JsonEmail.png)
Abrimos también a la carpeta de Usuarios y ejecutamos con npm run dev. En  obtenemos los datos actualizados, con la dirección de correo electrónico:
![Lista usuarios actualizada](listaUsuariosActualizada.png)
Finalmente, he revisado el código para conseguir que se mostrase la imagen en vez de la url de esta misma. Para ello he incorporado en api.js un html básico que nos permite visualizar correctamente la imagen en lugar de la url.
![ImagenURL](ImagenURL.png)
![Html](html.png)
