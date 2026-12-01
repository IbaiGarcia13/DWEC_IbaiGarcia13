const formulario = document.querySelector("#formulario-registro");
const tipoDocumento = document.querySelector("#tipo-documento");
const documento = document.querySelector("#documento");
const documentoLabel = document.querySelector("#documento-label");
const soporte = document.querySelector("#numero-soporte");
const soporteLabel = document.querySelector("#soporte-label");
const contenedorErrores = document.querySelector("#errores");

// Estas funciones se mantienen independientes para poder reutilizarlas por separado.
function validarNombre(valor) {
    return valor.trim().length > 0;
}

function validarPrimerApellido(valor) {
    return valor.trim().length > 0;
}

function validarContrasena(contrasena, repeticion) {
    const contieneNumero = /\d/.test(contrasena);
    const contieneSimbolo = /[!@#%^&*]/.test(contrasena);
    return contrasena.length > 12
        && contieneNumero
        && contieneSimbolo
        && contrasena === repeticion;
}

function validarRepetirContrasena(contrasena, repeticion) {
    const contieneNumero = /\d/.test(repeticion);
    const contieneSimbolo = /[!@#%^&*]/.test(repeticion);
    return repeticion.length > 12
        && contieneNumero
        && contieneSimbolo
        && contrasena === repeticion;
}

function validarFechaNacimiento(valor) {
    const coincide = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor.trim());
    if (!coincide) return false;

    const dia = Number(coincide[1]);
    const mes = Number(coincide[2]);
    const anio = Number(coincide[3]);
    const fechaNacimiento = new Date(anio, mes - 1, dia);

    if (
        fechaNacimiento.getFullYear() !== anio
        || fechaNacimiento.getMonth() !== mes - 1
        || fechaNacimiento.getDate() !== dia
    ) {
        return false;
    }

    const hoy = new Date();
    let edad = hoy.getFullYear() - anio;
    const cumpleAnosPendiente =
        hoy.getMonth() < mes - 1
        || (hoy.getMonth() === mes - 1 && hoy.getDate() < dia);

    if (cumpleAnosPendiente) edad--;
    return edad >= 18;
}

function validarDNI(valor) {
    const dni = valor.trim().toUpperCase().replace(/[\s-]/g, "");
    const coincide = /^(\d{8})([A-Z])$/.exec(dni);
    if (!coincide) return false;

    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    return letras[Number(coincide[1]) % 23] === coincide[2];
}

function validarNIE(valor) {
    const nie = valor.trim().toUpperCase().replace(/[\s-]/g, "");
    const coincide = /^([XYZ])(\d{7})([A-Z])$/.exec(nie);
    if (!coincide) return false;

    const inicio = { X: "0", Y: "1", Z: "2" }[coincide[1]];
    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    return letras[Number(inicio + coincide[2]) % 23] === coincide[3];
}

function validarDocumento(valor, tipo) {
    return tipo === "NIE" ? validarNIE(valor) : validarDNI(valor);
}

function validarCorreo(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(valor.trim());
}

function validarTelefono(valor) {
    const telefono = valor.trim();
    const digitos = telefono.replace(/\D/g, "");
    const primerCaracterValido = /^[6798]/.test(telefono) || telefono.startsWith("+");
    return primerCaracterValido && digitos.length >= 9;
}

function actualizarTipoDocumento() {
    const esNIE = tipoDocumento.value === "NIE";
    documentoLabel.textContent = esNIE ? "* NIE:" : "* DNI:";
    documento.placeholder = esNIE ? "X1234567L" : "12345678Z";
    documento.maxLength = esNIE ? 9 : 9;
    soporteLabel.textContent = esNIE ? "* Número de soporte/IXESP:" : "* Número de soporte/IDESP:";
    soporte.placeholder = esNIE ? "Ej.: 123456789" : "Ej.: A123456789";
}

tipoDocumento.addEventListener("change", actualizarTipoDocumento);

function quitarErroresVisuales() {
    formulario.querySelectorAll(".invalido").forEach((campo) => {
        campo.classList.remove("invalido");
    });
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    quitarErroresVisuales();

    const nombre = document.querySelector("#nombre");
    const primerApellido = document.querySelector("#primer-apellido");
    const fechaNacimiento = document.querySelector("#fecha-nacimiento");
    const contrasena = document.querySelector("#contrasena");
    const repetirContrasena = document.querySelector("#repetir-contrasena");
    const correo = document.querySelector("#correo");
    const telefono = document.querySelector("#telefono");
    const consentimiento = document.querySelector("#consentimiento");

    const errores = [];

    function comprobar(cumple, campo, mensaje) {
        if (!cumple) {
            errores.push(mensaje);
            campo.classList.add("invalido");
        }
    }

    comprobar(validarNombre(nombre.value), nombre, "Debe rellenar el campo Nombre.");
    comprobar(validarPrimerApellido(primerApellido.value), primerApellido, "Debe rellenar el campo primer apellido.");
    comprobar(validarFechaNacimiento(fechaNacimiento.value), fechaNacimiento,
        "La fecha de nacimiento debe tener el formato dd/mm/aaaa y corresponder a una persona mayor de edad.");
    comprobar(validarDocumento(documento.value, tipoDocumento.value), documento,
        tipoDocumento.value === "NIE" ? "Debe indicar un NIE válido." : "Debe indicar un DNI válido.");
    comprobar(soporte.value.trim().length > 0, soporte,
        tipoDocumento.value === "NIE"
            ? "Debe rellenar el campo Número de soporte/IXESP."
            : "Debe rellenar el campo Número de soporte/IDESP.");
    comprobar(validarContrasena(contrasena.value, repetirContrasena.value), contrasena,
        "La contraseña debe tener más de 12 caracteres, coincidir con la repetición y contener al menos un número y un símbolo (!@#%^&*).");

    comprobar(validarRepetirContrasena(contrasena.value, repetirContrasena.value),
        repetirContrasena,
        "Debe repetir la contraseña con las mismas características.");

    comprobar(validarCorreo(correo.value), correo, "El correo electrónico no tiene un formato correcto.");
    comprobar(validarTelefono(telefono.value), telefono,
        "El teléfono móvil debe empezar por 6, 7, 8, 9 o + y tener al menos 9 dígitos.");
    comprobar(consentimiento.checked, consentimiento,
        "Debe dar su consentimiento en el apartado DECLARACIONES.");

    if (errores.length > 0) {
        contenedorErrores.innerHTML = "<strong>Errores</strong><ul>"
            + errores.map((error) => `<li>${error}</li>`).join("")
            + "</ul>";
        contenedorErrores.classList.add("visible");
        contenedorErrores.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
    }

    contenedorErrores.classList.remove("visible");
    contenedorErrores.innerHTML = "";

    if (window.confirm("¿Desea enviar la solicitud de registro?")) {
        alert("Los datos cumplen todas las validaciones.");
        formulario.reset();
        actualizarTipoDocumento();
    }
});

actualizarTipoDocumento();
