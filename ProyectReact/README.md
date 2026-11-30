# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Como cree el proyecto 
 
 Utilice React + Vite, primero cree en el proyecto con el siguiente comando 

   npm create vite@latest nombre-del-proyecto

 Seleccione, que queria usar React, con Vite y que queria trabjar con JavaScript 

Tras este proceso se crea la carpeta del proyecto, a la cual accederemos con el siguiente comando 

    cd nombre-del-proyecto 

Una vez dentro utilizaremos este comando 

    npm install

Estos son los pasos de como cree el proyecto y lo deje funcioanl. Ahora pasaré a explicar el siguiente punto.

## Como ejecutar el proyecto para visualizarlo desde el navegador 

 El primer paso seria arrancar la api para poder acceder a la info de los alumnos, lo hariamos con el siguiente comando (mas adelante explicare toda la configuración de la api)
 Este seria el comando en mi proyecto, ya que tengo la api dentro de src. 

    node ./src/api.js

Una vez la api este ejecutada, ejecutariamos el servicio de nuestra web, de nuestro pryecto de React + Vite con este comando 

    npm run dev

## Configuración de la Api 

una vez tenemos el arhivo api.js hecho correctamente (explicare el contenido de este arhivo mas adelante) lanzaremos el siguiente comando, para crear un package.json 

    npm init -y 

modificaremos dicho arhivo añdiendo el "type": "module" dicho arhivo debe estar en la misma ruta que api.js para que la api funcione correctanemente al ser ejecutado
una vez hecho eso se peude ejecutra la api con el comando del apartado anterior y funcionara sin problemas. 

## Explicación de la api

La api tiene un array usuarios donde se almacenan todos los alumnos de clase, con su id, nombre, apellidos, una imagen random, una fehca de nacimeinto aleatoria y un 
correo electrónico el cual nos piden implementar 

Creamos un servidor http con soporte básico para CORPS, en el cual permitimos las peticiones desde el fornt (nuestra Web), configuramos la Api para que esuche en el puero 3000

## CargaUsusers.jsx 

Es un componente con una fucntion la cual le pasas un SetUsuarios y contacta con la api y obtiene todos los usuarios de la api y los setea en la constante usuarios
Esta function de este componente es llamada en la function del componente Boton.jsx

## Boton.jsx

Es un componente con una function a la cual se le pasa por parametros un SetUsuario de la constante que hay en Usuarios.jsx. La función dibuja el titulo y el boton, el cual implementa un onClickListener que llama a la function del componente CargaUsers a la cual le pasamos el SetUsuarios que pasaron por parametro a la function de Boton.jsx

## LisaUsarios.jsx

Es un componente que tiene una function a la cual le pasamos por parametro la constante usuarios, la cual ya ha sido seteada por cargarUsers cuando es llamado en el onClick de la function de Boton.jsx, esta function en LisaUsuarios pinta por pantalla todos los alumnos allmacenados en usuarios obtenidos de la api. Los dibuja siguiendo un formato de una lista no numerada y aplicando diferentes estilos css para darle un formato usable y accesible a la web. 

## Usuarios.jsx 

Es un componente el cual tiene un function en la cual, declaramos la constonante usuarios, con el setUsuarios y le asignamos un UseState para que podamos cambiar el estado de la constante usuarios. Despues de declarar la constante llamamos a la function de Boton.jsx y luego llamamos a la function de ListaUsuarios.jsx. Lo cual nos proporciona toda la estetica y logica de la página.

## App.jsx 

Su function devulve el retunr de la function de Usuarios.jsx

## Main.jsx

Se llama a la function de App.jsx la cual devulve todo el diseño y logica de la web. 

## Cuestiones 

## Cuestión 1 ¿Qué criterio de usabilidad o accesibilidad has aplicado en tu prototipo y por qué elegiste esos controles y colores?

He aplicado los siguientes criterios de usabilidad 

1º Diseño Estético y Minimalismo 
Es un diseño limpio e intiuitivo con solo los elementos necesarios para que funcione la web 

2º Reconocmiento antes que Memorización 
Tiene un diseño intuitivo y claro, no hay que memorizar nada, tiene un funcionamiento sencillo, claro e intuitivo.

3º Prevención de errores 
Al no tner más popciones que mostrar los datos de los alumnos/ususarios, se reducen muchismo los posibles erroes, en una aplicación cuantas más opciones o conexiones tengas más posibles errores podran suceder 

Resumiendo mi web tiene un diseño intuitivo, claro, minimalista y sencillo. Tocando el tema de la accesibilidad considero que mi aplicación tiene una organización coherente ademas de tener una buena fuente y un buen contraste, es decir facilita una correcta lectura y uso de la web. 

Pase el WAVE en mi web y obtuve 0 erroes, una puntaicón de 9.7 sobre 10. Tengo 13 por el texto que incluyen las fotos el cual es renundante con el nombre que se muestra en la web de cada uno de los alumnos. 

Elegi los colores de mi web por que tienen un buen constrante le dan una apriencia sencilla minimalista, le dan a la letra una buena legibilidad y me gusta el estilo que le da a la web. 

## Cuestión 2 ¿Qué ocurre en tu código desde que pulsas el botón hasta que aparece la lista de usuarios?

Al pulsar el boton se activa el onClickListener que llama a la function del componente CargaUsers,se hace una llamada a la api y con los datos que devuleves se cargan los usuarios devueltos de la api en la constante Usuarios encontrada en Usuarios.jsx utilizando el setUsuarios y la propiedad del useState, una vez que se ha modificado el estado de la constante la function del componente LisaUsarios.jsx a la cual se le pasa la constante, al tener un cambio en esta consatante dibuja siguiendo su estrucutura indicada en la function, utilizando todos los datos seteados en la constante usuarios. 

Resumiendo el funcionamiento al tocar el boton se cargan los datos de la api en una constante que se pasa a la function de dibujado, al haber un nuevo estado en esta constante la funcion de dibujado dibuja estos datos siguiendo la estructura indicada. 

## Cuestion 3 ¿Qué es CORS y por qué tu API necesita configurarlo para que el cliente del puerto 5173 pueda llamarla?

CORS es un mécanismo de seguridad del navegador que controla si una página web puede pedir datos a un servidor distinto al suyo. Necesito configurarlo en la Api para que el cliente puede obtener y mostrar la respuesta en la web, si no lo configurara utilizando res.setHeader('Access-Control-Allow-Origin', '*'); me saldría un error blocked by CORS policy al darle al boton de cargar usuarios. En esta linea de codigo  res.setHeader('Access-Control-Allow-Origin', '*'); la modifique porque antes estaba asi  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173'); pero me daba un error a cargar los usuarios, asi que utilice el asterisco que permite que culquier puerto pueda contactar con mi api para evitar este problema. 


## Modificación añadir campo email 

Lo añadí sin problemas lo añadí primero al array de la api y luego en la function del componente LisaUsuarios.jsx trate ese nuevo dato para mostrarlo por pantalla. 

## Estetica de la web Prototipo en Figma 

Enlace de mi proyecto en Figma https://www.figma.com/design/UcWKswwmO8kGpR9mQUPFxW/Listado-de-usuarios?node-id=0-1&t=ai4Yyr8jE1IXxGez-1

![Captura de la aplicación](./src/assets/Figma.png)

## Imagenes de la web 

![Captura de la aplicación](./src/assets/WebFoto1.png)

![Captura de la aplicación](./src/assets/WebFoto2.png)

![Captura de la aplicación](./src/assets/WebFoto3.png)

![Captura de la aplicación](./src/assets/WebFoto4.png)
