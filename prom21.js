for (let i = 1; i <= 3; i++) {
    const nuevoParrafo = document.createElement("p");
    nuevoParrafo.textContent = `Párrafo ${i}`;
    nuevoParrafo.id = `parrafo${i}`;
    contenedor.appendChild(nuevoParrafo);
}

const segundoParrafo = document.getElementById("parrafo2");
segundoParrafo.remove();