//Clae Boton, se encarga de pintar el titulo y el boton con el onClick, para cuando sea pulsado llame a CargaUsers con el setUsuarios que se le pasa a Boton.

import CargaUsers from "./CargaUsers";

function Boton({ setUsuarios }) {
    return (
        <div className="cabecera">
            <header>
                  <h1>Listado de usuarios</h1>
            </header>
          

            <button onClick={() => CargaUsers(setUsuarios)}>
                Mostrar usuarios
            </button>
        </div>
    )
}

export default Boton;