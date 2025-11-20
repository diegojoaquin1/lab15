const contenedor = document.getElementById("contenedorParrafos");
const parrafos = Array.from(contenedor.querySelectorAll("p"));

parrafos.sort((a, b) => {
    return a.textContent.localeCompare(b.textContent);
});

contenedor.innerHTML = "";
parrafos.forEach(parrafo => {
    contenedor.appendChild(parrafo);
});