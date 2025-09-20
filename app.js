const flotante = document.getElementById("flotante");
const imgPrincipal = document.getElementById("imgprincipal");
const miniaturas = document.querySelectorAll(".min");
const btnCerrar = document.getElementById("equis");
const btnSiguiente = document.getElementById("sig");
const btnAnterior = document.getElementById("ant");

let imagenes = [];
let indiceActual = 0;


miniaturas.forEach((img, i) => {
    imagenes.push(img.src);
    img.addEventListener("click", () => {
        indiceActual = i;
        mostrarImagen();
        mostrarLightbox();
    });
});


let imagenActual = 0

function mostrarLightbox() {
    flotante.style.top = "0px"
}
function ocultarLightbox() {
    flotante.style.top = "-100vh"
}
function siguiente() {
     imagenActual++
  if (imagenActual >= imagenes.length) {
    imagenActual = 0
     }
  imgprincipal.src = imagenes[imagenActual]
}
function anterior() {
    imagenActual--
  if (imagenActual < 0) {
    imagenActual = imagenes.length - 1
    }
  imgprincipal.src = imagenes[imagenActual]
}

//Falta crear los eventos con addEventListener

btnCerrar.addEventListener("click", ocultarLightbox);

btnSiguiente.addEventListener("click", () => {
    indiceActual = (indiceActual + 1) % imagenes.length;
    mostrarImagen();
});

btnAnterior.addEventListener("click", () => {
    indiceActual = (indiceActual - 1 + imagenes.length) % imagenes.length;
    mostrarImagen();
});

flotante.addEventListener("click", (e) => {
    if (e.target === flotante || e.target.id === "cuadro") {
        ocultarLightbox();
    }
});





