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
formUsu.addEventListener("submit", function(event) {
    event.preventDefault(); // evita q se recarge la página
    if (validarUsuario()) { // ejecuta la validación q se usa al perder el foco
        // si es válido muestra inicio
        inicio.hidden = false;
        acceso.hidden = true;
        saludo.textContent = `hola ${nomUsu.value}`;
       /* ultimaVisita.textContent = `Tú última visita fue`;

        //COOKIES
        const fechaActual = new Date();
        const usu = nomUsu.value.toLowerCase();
        // recuperamos las cookies existentes
        const cookie = document.cookie;
        console.log("Antes:", cookie);
        //creamos la cookie para guardar la última sesión
        document.cookie = `visita_${usu}=${fechaActual.toISOString()}; path=/`;
        //combrobamos si se ha guardado
        console.log("Después: ", document.cookie);
        */
    }
});

//