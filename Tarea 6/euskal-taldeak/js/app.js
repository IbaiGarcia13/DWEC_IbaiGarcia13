var titulo = document.getElementById("titulo");
var formulario = document.getElementById("formulario-grupo");
var nombreInput = document.getElementById("nombre-grupo");
var estiloInput = document.getElementById("estilo-grupo");
var mensaje = document.getElementById("mensaje");
var contador = document.getElementById("contador");
var listaGrupos = document.getElementById("lista-grupos");
var btnResaltar = document.getElementById("btn-resaltar");
var btnLimpiar = document.getElementById("btn-limpiar");

function anadirGrupo(nombre, estilo) {
  var li = document.createElement("li");
  li.textContent = nombre + " (" + estilo + ")";
  listaGrupos.appendChild(li);
}

anadirGrupo("Kortatu", "Rock");
anadirGrupo("Zea Mays", "Pop");
anadirGrupo("Esne Beltza", "Folk");
contador.textContent = "Total de grupos: " + listaGrupos.children.length;

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  var nombre = nombreInput.value.trim();
  var estilo = estiloInput.value;

  if (nombre === "") {
    mensaje.textContent = "Debes escribir un nombre de grupo";
    mensaje.style.color = "red";
  } else {
    anadirGrupo(nombre, estilo);
    nombreInput.value = "";
    contador.textContent = "Total de grupos: " + listaGrupos.children.length;
    mensaje.textContent = "Grupo añadido correctamente";
    mensaje.style.color = "green";
  }
});

btnResaltar.addEventListener("click", function () {
  titulo.className = titulo.className === "destacado" ? "" : "destacado";
});

btnLimpiar.addEventListener("click", function () {
  listaGrupos.innerHTML = "";
  contador.textContent = "Total de grupos: 0";
  mensaje.textContent = "";
});
