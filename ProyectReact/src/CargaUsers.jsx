 //Funcion CargaUsers se encanta de coger los usuarios que nos da la API y usar SetUsuarios para meterlos en usuarios en nuestra clase Usuarios.jsx
 
 function CargaUsers(setUsuarios) {
    // Petición GET a la API en Node.js
    return(
    fetch('http://localhost:3000/api/usuarios')
      .then(res => res.json())
      .then(datos => setUsuarios(datos))
    );
  }

export default CargaUsers;