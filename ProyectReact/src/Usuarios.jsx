//aqui en usuarios es donde llamamos a todas nuestras funciones y componentes, luego usuarios se llama en App.jsx 


// Importas useState para gestionar el estado
import { useState } from 'react';
import CargaUsers from './CargaUsers';
import Boton from './Boton';
import ListaUsuarios from './LisaUsuarios';

// la funcion Ususarios que llamaremos en App.jsx
function Usuarios() {
  // Aquí vas a guardar la lista de usuarios que llega de la API
  const [usuarios, setUsuarios] = useState([]);

  

 
  return (
    <div>
         {/* Llamamos al componente con la funcion Boton, para que pinte el titulo y el boton con el onClickListener,
         le pasamos setUsuarios, por que boton llamara a CargaUsers y necesitara setUsuarios para seterlos */}
      <Boton setUsuarios={setUsuarios} />
          
           {/* Una vez cargado el titulo y el boton con todas sus funcionalidades pintaremos los susarios, que tenga la constante usuarios */}
        <ListaUsuarios usuarios={usuarios}/>
    </div>
  );
}

export default Usuarios;