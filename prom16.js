const lista = document.querySelector("ul");
const elementosLi = lista.children;
const ultimoLi = elementosLi[elementosLi.length - 1];

lista.insertBefore(ultimoLi, elementosLi[0]);