// PANTALLA BIENVENIDA
// creamos la variable bienvenida y acceso y seleccionamos contador
const bienvenida = document.getElementById("bienvenida");
const acceso = document.getElementById("acceso");
const contador = document.getElementById("contador");
// creamos variable para guardar los segundos
let contadorSeg = Number(contador.textContent);

// PANTALLA ACCESO
// creamos variables del formulario y el formulario
const formUsu = document.getElementById("form-usu");
const nomUsu = document.getElementById("nom-usu");
const errorUsu = document.getElementById("error-usu");

// PANTALLA INICIO
//creamos variables de inicio, saludo, ultima-visita y el boton
const inicio = document.getElementById("inicio");
const saludo = document.getElementById("saludo");
const ultimaVisita = document.getElementById("ultima-visita");
const botonTarjetas = document.getElementById("tarjetas");

//PANTALLA TARJETAS
//creamos variables de tarjetas
const pantallaTarjetas = document.getElementById("pantalla-tarjetas");
const botonVolverInicio = document.getElementById("volver-inicio");
// Elementos del formulario de tarjetas
const formTarjetas = document.getElementById("form-tarjetas");
const palabra = document.getElementById("palabra");
const traduccion = document.getElementById("traduccion");
const categoria = document.getElementById("categoria");
const dificultad = document.getElementById("dificultad");
const guardarTarjeta = document.getElementById("guardar-tarjeta");
// variables del listado de tarjetas
const tablaTarjetas = document.getElementById("tabla-tarjetas");
const cuerpoTabla = document.getElementById("cuerpo-tabla");
const cargandoTarjetas = document.getElementById("cargando-tarjetas");
const contadorTarjetas = document.getElementById("contador-tarjetas");
// array para almacenar las tarjetas guardadas correctamente
const tarjetasGuardadas = [];
// contador de tarjetas pendientes de guardar
let tarjetasPendientes = 0;
// guardamos el usuario que ha iniciado sesión
let usuarioActual = "";


// al pulsat crtl + F10 pasamos al acceso
document.addEventListener("keydown", function (event) {
    if (!bienvenida.hidden && event.ctrlKey && event.key === "F10") {
        event.preventDefault(); // Evita la acción predeterminada del nv

        // cancelamos el cambio automático
        clearTimeout(temporizador);
        mostrarAcceso(); //llamamos a la función
    }
});

// ocultamos la bienvenida y mostramos acceso
function mostrarAcceso() {
    bienvenida.hidden = true;
    acceso.hidden = false;
}

// programamos llamada para q ocurra a los 5seg
const temporizador = setTimeout(mostrarAcceso, 5000);

//creamos funcion para recibir el tiempo q pasa
function timeout(ms) {
    return new Promise(function (resolve) {
        setTimeout(resolve, ms);
    });
}

// actualizamos contador cada seg
async function cuentaAtras() {
    // Repetimos mientras queden segundos
    while (contadorSeg > 0) {
        // Esperamos un segundo
        await timeout(1000);

        // si ya estamos en acceso terminamos cuenta atrás
        if (bienvenida.hidden) {
            return;
        }
        // Restamos un segundo
        contadorSeg--;

        // Actualizamos el número que aparece en la página
        contador.textContent = contadorSeg;
    }
}
//iniciamos cuenta atrás
cuentaAtras();

// funcion para validar formulario usuario
function validarUsuario() {
    const patron = /^(?=.*[0-9])[a-zA-Z][a-zA-Z0-9._]{4,14}$/;
    if (!patron.test(nomUsu.value)) { // si no cumple el patron
        errorUsu.textContent =
            "Usa de 5 a 15 caracteres, empieza por una letra e incluye al menos un número. Solo se permiten letras sin acentos, números, puntos y guiones bajos.";
        nomUsu.select();
        return false;
    } else {
        // si es valido
        errorUsu.textContent = "";
        return true;
    }
}

// validar al perder el foco (evento blur)
nomUsu.addEventListener("blur", validarUsuario); //sin parentesis pq así se ejecuta cuando ocurra el evento

// al clickar enter (submit)
formUsu.addEventListener("submit", function (event) {
    event.preventDefault(); // evita q se recarge la página
    if (validarUsuario()) { // ejecuta la validación q se usa al perder el foco
        // si es válido muestra inicio
        inicio.hidden = false;
        acceso.hidden = true;
        saludo.textContent = `hola ${nomUsu.value}`;
    }

    // COOKIES: última visita del usuario

    // pasamos el usuario a minúsculas para que no distinga mayúsculas
    const usu = nomUsu.value.toLowerCase();
    // guardamos el usuario para poder acceder a sus tarjetas
    usuarioActual = usu;
    // cargamos las tarjetas del usuario que acaba de entrar
    cargarTarjetasDeCookie();
    const nomCookie = `visita_${usu}`;

    // buscamos la cookie de este usuario
    const cookieVisita = document.cookie
        .split(";")
        .map(function (cookie) {
            return cookie.trim();
        })
        .find(function (cookie) {
            return cookie.startsWith(nomCookie + "=");
        });

    if (cookieVisita) {
        // obtenemos la fecha de la visita anterior
        const fechaAnterior = cookieVisita.substring(nomCookie.length + 1);
        const fecha = new Date(fechaAnterior);

        // preparamos la fecha y la hora con ceros a la izquierda
        const dia = String(fecha.getDate()).padStart(2, "0");
        const mes = String(fecha.getMonth() + 1).padStart(2, "0");
        const año = fecha.getFullYear();
        const horas = String(fecha.getHours()).padStart(2, "0");
        const minutos = String(fecha.getMinutes()).padStart(2, "0");
        const segundos = String(fecha.getSeconds()).padStart(2, "0");

        ultimaVisita.textContent =
            `Tu última visita fue: ${dia}/${mes}/${año} a las ${horas}:${minutos}:${segundos}`;
    } else {
        // si no existe la cookie, es la primera visita
        ultimaVisita.textContent = "Es tu primera visita";
    }

    // guardamos la visita actual para la próxima vez
    const fechaActual = new Date();
    document.cookie =
        `${nomCookie}=${fechaActual.toISOString()}; max-age=31536000; path=/; SameSite=Lax`;

    // comprobamos si el navegador ha guardado la cookie
    const cookieGuardada = document.cookie
        .split(";")
        .some(function (cookie) {
            return cookie.trim().startsWith(nomCookie + "=");
        });

    console.log("Cookie guardada:", cookieGuardada);
});

// función funcionamiento botón tarjetas
botonTarjetas.addEventListener("click", function () {
    inicio.hidden = true;
    pantallaTarjetas.hidden = false;
    formTarjetas.reset();
    guardarTarjeta.disabled = true;

    // deshabilitamos el formulario durante la carga
    palabra.disabled = true;
    traduccion.disabled = true;
    categoria.disabled = true;
    dificultad.disabled = true;
    botonVolverInicio.disabled = true;

    // cargamos las tarjetas con un retardo de 4 segundos
    cargarTarjetas(true).then(function () {
        // habilitamos los campos cuando termina la carga
        palabra.disabled = false;
        traduccion.disabled = false;
        categoria.disabled = false;
        dificultad.disabled = false;
        botonVolverInicio.disabled = false;
        palabra.focus();
    });
});

//función funcionamiento botón volver-inicio
botonVolverInicio.addEventListener("click", function () {
    inicio.hidden = false;
    pantallaTarjetas.hidden = true;
});

//controlamos las teclas permitidas en dificultad
dificultad.addEventListener("keydown", function (event) {
    const patron = /^[1-5]$/;

    // permitimos los atajos del teclado
    if (event.ctrlKey || event.metaKey) {
        return;
    }

    // impedimos escribir caracteres distintos del 1 al 5 
    if (event.key.length === 1 && !patron.test(event.key)) { // event.key obtiene la tecla pulsada
        event.preventDefault();
    }
});

// validamos también el contenido introducido al pegar el txt
// "keydown" impide q se escriban caracteres incorrecto
// "input" comprueba el contenido del campo, incluso cuando se pega el txt
dificultad.addEventListener("input", function () {
    const patron = /^[1-5]$/;

    if (!patron.test(dificultad.value)) {
        dificultad.value = "";
    }
});

// función para validar los campos del formulario de tarjetas
function validarTarjeta() {
    const patron = /^[1-5]$/;

    // comprobamos que todos los campos sean válidos
    if (palabra.value.trim() !== "" &&
        traduccion.value.trim() !== "" &&
        categoria.value !== "" &&
        patron.test(dificultad.value)) {

        // si todos los campos son válidos habilitamos el botón
        guardarTarjeta.disabled = false;
    } else {
        // si algún campo no es válido deshabilitamos el botón
        guardarTarjeta.disabled = true;
    }
}

// validamos el formulario cada vez que cambia algún campo
formTarjetas.addEventListener("input", validarTarjeta);

// al pulsar el botón guardar
formTarjetas.addEventListener("submit", function (event) {
    // evitamos que se recargue la página
    event.preventDefault();

    // creamos un objeto para guardar los datos de la tarjeta
    const tarjeta = {
        palabra: palabra.value.trim(),
        traduccion: traduccion.value.trim(),
        categoria: categoria.value,
        dificultad: Number(dificultad.value)
    };

    // mostramos los datos por consola para comprobarlos
    const estado = añadirTarjeta(tarjeta);
    // iniciamos el guardado asíncrono de la tarjeta
    guardarTarjetaAsync(tarjeta, estado);

    // reseteamos los campos del formulario
    formTarjetas.reset();

    // deshabilitamos el botón guardar
    guardarTarjeta.disabled = true;

    // devolvemos el foco al campo palabra
    palabra.focus();
});

// función para añadir una tarjeta a la tabla
function añadirTarjeta(tarjeta) {
    //creamos una fila
    const fila = document.createElement("tr");

    // creamos las celdas d la fila
    const celdaPalabra = document.createElement("td");
    const celdaTraduccion = document.createElement("td");
    const celdaCategoria = document.createElement("td");
    const celdaDificultad = document.createElement("td");
    const celdaEstado = document.createElement("td");

    // añadimos los datos de la tarjeta a las celdas
    celdaPalabra.textContent = tarjeta.palabra;
    celdaTraduccion.textContent = tarjeta.traduccion;
    celdaCategoria.textContent = tarjeta.categoria;
    celdaDificultad.textContent = tarjeta.dificultad;
    celdaEstado.textContent = "Guardando...";

    // añadimos las celdas a la fila
    fila.appendChild(celdaPalabra);
    fila.appendChild(celdaTraduccion);
    fila.appendChild(celdaCategoria);
    fila.appendChild(celdaDificultad);
    fila.appendChild(celdaEstado);

    // añadimos la fila al cuerpo de la tabla
    cuerpoTabla.appendChild(fila);

    // devolvemos la celda para modificar su estado más adelante
    return celdaEstado;
}

// función asíncrona para guardar una tarjeta
async function guardarTarjetaAsync(tarjeta, estado) {
    // aumentamos el número de tarjetas pendientes
    tarjetasPendientes++;

    // deshabilitamos el botón atrás
    botonVolverInicio.disabled = true;

    // esperamos 4 seg simulando el guardado de un servidor
    await timeout(4000);

    // comprobamos si la palabra ya existe en el array
    const existe = tarjetasGuardadas.some(function (t) {
        return t.palabra.trim().toLowerCase() ===
            tarjeta.palabra.trim().toLowerCase();
    });

    if (existe) {
        // si la palabra está repetida mostramos error
        estado.textContent = "ERROR";
    } else {
        // añadimos la tarjeta al array
        tarjetasGuardadas.push(tarjeta);

        if (guardarTarjetasEnCookie()) {
            // si se ha guardado, cambiamos el estado a OK
            estado.textContent = "OK";

            // actualizamos el contador
            contadorTarjetas.textContent = tarjetasGuardadas.length;
        } else {
            // si no se ha guardado, quitamos la tarjeta del array
            tarjetasGuardadas.pop();

            // mostramos error en la tabla
            estado.textContent = "ERROR";
        }
    }

    // restamos una tarjeta pendiente
    tarjetasPendientes--;

    // si no quedan tarjetas pendientes habilitamos el botón atrás
    if (tarjetasPendientes === 0) {
        botonVolverInicio.disabled = false;
    }
}

// función asíncrona para cargar las tarjetas guardadas
async function cargarTarjetas(retardo = false) {
    // mostramos el mensaje de carga y ocultamos la tabla
    cargandoTarjetas.hidden = false;
    tablaTarjetas.hidden = true;

    // si retardo es true esperamos 4 segundos
    if (retardo) {
        await timeout(4000);
    }

    // vaciamos el contenido de la tabla
    cuerpoTabla.textContent = "";

    // recorremos las tarjetas guardadas
    tarjetasGuardadas.forEach(function (tarjeta) {
        // añadimos la tarjeta a la tabla
        const estado = añadirTarjeta(tarjeta);

        // mostramos el estado OK porque ya está guardada
        estado.textContent = "OK";
    });

    // actualizamos el contador de tarjetas
    contadorTarjetas.textContent = tarjetasGuardadas.length;

    // ocultamos el mensaje de carga y mostramos la tabla
    cargandoTarjetas.hidden = true;
    tablaTarjetas.hidden = false;
}

// función para guardar las tarjetas del usuario en una cookie
function guardarTarjetasEnCookie() {
    const nomCookie = `tarjetas_${usuarioActual}`;

    // convertimos el array a texto y lo codificamos
    const tarjetasTexto = JSON.stringify(tarjetasGuardadas);
    const tarjetasCodificadas = encodeURIComponent(tarjetasTexto);

    // guardamos la cookie durante un año
    document.cookie =
        `${nomCookie}=${tarjetasCodificadas}; max-age=31536000; path=/; SameSite=Lax`;

    // comprobamos que la cookie se haya guardado con el valor esperado
    const cookieGuardada = document.cookie
        .split(";")
        .map(function (cookie) {
            return cookie.trim();
        })
        .find(function (cookie) {
            return cookie.startsWith(nomCookie + "=");
        });

    return cookieGuardada === `${nomCookie}=${tarjetasCodificadas}`;
}

// función para recuperar las tarjetas del usuario desde su cookie
function cargarTarjetasDeCookie() {
    const nomCookie = `tarjetas_${usuarioActual}`;

    // buscamos la cookie de tarjetas del usuario
    const cookieTarjetas = document.cookie
        .split(";")
        .map(function (cookie) {
            return cookie.trim();
        })
        .find(function (cookie) {
            return cookie.startsWith(nomCookie + "=");
        });

    // vaciamos el array antes de cargar las tarjetas del usuario
    tarjetasGuardadas.length = 0;

    if (cookieTarjetas) {
        // obtenemos el contenido después del signo =
        const valor = cookieTarjetas.substring(nomCookie.length + 1);

        // descodificamos el texto y lo convertimos en un array
        const tarjetas = JSON.parse(decodeURIComponent(valor));

        // añadimos las tarjetas recuperadas al array
        tarjetasGuardadas.push(...tarjetas);
    }
}