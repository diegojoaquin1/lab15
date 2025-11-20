const seccion = document.getElementById("miSection");

const nuevoH2 = document.createElement("h2");
nuevoH2.textContent = "Título nuevo";
seccion.appendChild(nuevoH2);

const nuevoP = document.createElement("p");
nuevoP.textContent = "Descripción generada";
seccion.appendChild(nuevoP);

const nuevaLista = document.createElement("ul");
for (let i = 1; i <= 3; i++) {
    const nuevoLi = document.createElement("li");
    nuevoLi.textContent = `Ítem ${i}`;
    nuevaLista.appendChild(nuevoLi);
}
seccion.appendChild(nuevaLista);

const h2Original = seccion.querySelector("h2:first-of-type");
if (h2Original) {
    h2Original.remove();
}