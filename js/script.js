var anio = document.getElementById("anio");
if (anio) {
  anio.innerHTML = new Date().getFullYear();
}

var contador = document.getElementById("contadorProyectos");
var proyectos = document.querySelectorAll(".lista-proyectos .item");
if (contador) {
  contador.innerHTML = "Número de proyectos: " + proyectos.length;
}

var btnArriba = document.getElementById("btnArriba");
if (btnArriba) {
  window.onscroll = function () {
    btnArriba.style.display = (window.scrollY > 300) ? "block" : "none";
  };

  btnArriba.onclick = function () {
    window.scrollTo(0, 0);
  };
}
