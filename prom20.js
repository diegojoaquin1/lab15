const nuevaLista = document.createElement("ul");

for (let i = 1; i <= 5; i++) {
    const nuevoLi = document.createElement("li");
    const nuevoSpan = document.createElement("span");
    nuevoSpan.textContent = "Nivel interno";
    
    nuevoLi.appendChild(nuevoSpan);
    nuevaLista.appendChild(nuevoLi);
}

document.body.appendChild(nuevaLista);