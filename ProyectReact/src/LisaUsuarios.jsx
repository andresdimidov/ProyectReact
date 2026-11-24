// Funcion ListaUsuarios, se le pasa la constante usuarios que cuando se llama ya esta seteada con los datos de los susurios de las Apis, esta función se encarga de dibujar
// todos los usuarios con un formato usable accesible y ordenado.


function ListaUsuarios({ usuarios }) {
    return (
        <ul className="lista">
            {usuarios.map(u => (
                <li key={u.id} className="usuario">
                    <img src={u.urlImagen} alt={u.nombre} />
                    <div>
                        <div className="nombre">{u.nombre} {u.apellidos}</div>
                        <div className="dato">Nacimiento: {u.fechaNacimiento}</div>
                        <div className="dato">{u.email}</div>
                    </div>
                </li>
            ))}
        </ul>
    )
}

export default ListaUsuarios;