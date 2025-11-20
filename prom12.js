const parrafo = document.getElementById("parrafoReemplazar");
const nuevoDiv = document.createElement("div");
nuevoDiv.textContent = "Párrafo reemplazado";

parrafo.parentNode.replaceChild(nuevoDiv, parrafo);