const cantidadDivs = document.querySelectorAll("div").length;
const nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = `Hay ${cantidadDivs} elementos div en el documento`;

document.body.appendChild(nuevoParrafo);