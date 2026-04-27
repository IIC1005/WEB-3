const input_nombre = document.getElementById("input-nombre");
const input_color = document.getElementById("input-color");
const input_descripcion = document.getElementById("input-descripcion");
const input_link_foto = document.getElementById("input-link-foto");
const input_api_key = document.getElementById("input-api-key");
const input_nueva_publicacion = document.getElementById("input-nueva-publicacion");

const boton_mandar_perfil = document.getElementById("boton-mandar-perfil");
const boton_recuperar_perfil = document.getElementById("boton-recuperar-perfil");
const boton_enviar_publicacion = document.getElementById("boton-enviar-publicacion");

// ============================================================
// BOTÓN ENVIAR PERFIL A LA API
// ============================================================
boton_mandar_perfil.addEventListener("click", mandar_perfil);

function mandar_perfil() {
    const nombre = input_nombre.value;
    const apellido = input_apellido.value;
    const color = input_color.value;
    const descripcion = input_descripcion.value;
    const publicaciones = input_publicaciones.value;
    const api_key = input_api_key.value;

    // ESCRIBE AQUÍ EL CÓDIGO QUE ENVÍE LOS INPUTS A LA API

}


// ============================================================
// BOTÓN RECUPERAR PERFIL DESDE LA API
// ============================================================

boton_recuperar_perfil.addEventListener("click", recuperar_perfil);

function recuperarPerfil() {
    // REEMPLAZA LOS "" POR EL CÓDIGO QUE RECUPERA LOS DATOS DESDE LA API
    const nuevo_nombre = "";
    const nuevo_apellido = "";
    const nuevo_color = "";
    const nueva_descripcion = "";
    const nuevas_publicaciones = "";
    const nuevos_amigos = "";

    actualizarNombre(nuevo_nombre, nuevo_apellido);
    actualizarAmigos(nuevos_amigos);
    actualizarDescripcion(nueva_descripcion);
    actualizarPublicaciones(nuevas_publicaciones);
}


// ============================================================
//
// NO TOCAR NADA DESDE AQUÍ HACIA ABAJO
//
// ============================================================

// ============================================================
// BOTÓN "Cambiar color"
// ============================================================
botonCambiarColor.addEventListener("click", actualizarColor);


// ------------------------------------------------------------
// Función: actualizarNombre
// ------------------------------------------------------------
function actualizarNombre(nombre, apellido) {
    nombreCompleto.textContent = nombre + " " + apellido;
}


// ------------------------------------------------------------
// Función: actualizarAmigos
// ------------------------------------------------------------
function actualizarAmigos(amigos) {
    const texto = amigos;
    const nombres = texto.split(",");
    listaAmigos.innerHTML = "";

    for (let i=0; i < nombres.length; i++) {
        const li = document.createElement("li");
        li.textContent = nombres[i];
        listaAmigos.appendChild(li);
    }

    contadorAmigos.textContent = nombres.length;
}


// ------------------------------------------------------------
// Función: actualizarDescripcion
// ------------------------------------------------------------
function actualizarDescripcion(descripcion) {
    const texto = descripcion;
    descripcionPerfil.textContent = texto;
}


// ------------------------------------------------------------
// Función: actualizarPublicaciones
// ------------------------------------------------------------
function actualizarPublicaciones(publicaciones) {
    const texto = publicaciones;
    const parrafos = texto.split("\n");

    listaPublicaciones.innerHTML = "";
    for (let i=0; i < parrafos.length; i++) {
        const p = document.createElement("p");
        p.textContent = parrafos[i];
        listaPublicaciones.appendChild(p);
    }

    contadorPosts.textContent = parrafos.length;
}


// ------------------------------------------------------------
// Función: actualizarColor
// ------------------------------------------------------------
function actualizarColor() {
    const color = inputColor.value;
    portada.style.background = color;
}