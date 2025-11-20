const divs = document.querySelectorAll("div");
const colores = ["#ffcccc", "#ccffcc", "#ccccff", "#ffffcc", "#ffccff"];

divs.forEach((div, index) => {
    div.style.backgroundColor = colores[index % colores.length];
});