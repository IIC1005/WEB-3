const input_nombre = document.getElementById("input-nombre");
const input_color = document.getElementById("input-color");
const input_descripcion = document.getElementById("input-descripcion");
const input_link_imagen = document.getElementById("input-link-imagen");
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
    const api_key = input_api_key.value;

    const datos_perfil = {
        nombre: input_nombre.value,
        color: input_color.value,
        descripcion: input_descripcion.value,
        link_imagen: input_link_imagen.value
    };

    // Usa fetch para enviar la variable datos_perfil a la API:
}

// ============================================================
// BOTÓN ENVIAR PUBLICACIÓN A LA API
// ============================================================

boton_enviar_publicacion.addEventListener("click", enviar_publicacion);

function enviar_publicacion() {
    const api_key = input_api_key.value;
    const nueva_publicacion = input_nueva_publicacion.value;

    const datos_publicacion = {
        contenido: nueva_publicacion
    };

    // Usa fetch para enviar la variable datos_publicacion a la API:
}

// ============================================================
// BOTÓN RECUPERAR PERFIL DESDE LA API
// ============================================================

boton_recuperar_perfil.addEventListener("click", recuperar_perfil);

function recuperar_perfil() {
    const api_key = input_api_key.value;
    // Aquí tienes que hacer 3 fetch, uno para el perfil, otro para los amigos y otro para las publicaciones
    // En las variables data tienes que dejar los valores que la API te retorne
    let data_perfil = "";

    let data_amigos = "";

    let data_publicaciones = "";

    actualizar_perfil(data_perfil);
    actualizar_amigos(data_amigos);
    actualizar_publicaciones(data_publicaciones);
}


// ============================================================
//
// NO TOCAR NADA DESDE AQUÍ HACIA ABAJO
//
// ============================================================


// ============================================================
// FUNCIÓN ACTUALIZAR PERFIL
// ============================================================

function actualizar_perfil(data_perfil) {
    actualizar_nombre(data_perfil.nombre);
    actualizar_color(data_perfil.color);
    actualizar_descripcion(data_perfil.descripcion);
    actualizar_imagen(data_perfil.link_imagen);
}

// ============================================================
// FUNCIÓN ACTUALIZAR AMIGOS
// ============================================================

function actualizar_amigos(lista_amigos) {
    const contenedor_amigos = document.getElementById("lista-amigos");
    contenedor_amigos.innerHTML = "";

    lista_amigos.forEach(amigo => {
        const elemento_amigo = document.createElement("p");
        elemento_amigo.textContent = amigo.nombre;
        contenedor_amigos.appendChild(elemento_amigo);
    });
}

// ============================================================
// FUNCIÓN ACTUALIZAR PUBLICACIONES
// ============================================================

function actualizar_publicaciones(lista_publicaciones) {
    const contenedor_publicaciones = document.getElementById("lista-publicaciones");
    contenedor_publicaciones.innerHTML = "";

    lista_publicaciones.forEach(publicacion => {
        const elemento_publicacion = document.createElement("p");
        elemento_publicacion.textContent = publicacion.contenido;
        contenedor_publicaciones.appendChild(elemento_publicacion);
    });
}

// ------------------------------------------------------------
// Función: actualizarNombre
// ------------------------------------------------------------
function actualizar_nombre(nombre) {
    document.getElementById("nombre-completo").textContent = nombre;
}


// ------------------------------------------------------------
// Función: actualizarDescripcion
// ------------------------------------------------------------
function actualizar_descripcion(descripcion) {
    document.getElementById("descripcion-perfil").textContent = descripcion;
}


// ------------------------------------------------------------
// Función: actualizarColor
// ------------------------------------------------------------

function actualizar_color(color) {
    document.getElementById("portada").style.background = `linear-gradient(135deg, ${color} 0%, #9face6 100%)`;
}


// ------------------------------------------------------------
// Función: actualizarImagen
// ------------------------------------------------------------

function actualizar_imagen(link_imagen) {
    document.getElementById("imagen-perfil").src = link_imagen;
}