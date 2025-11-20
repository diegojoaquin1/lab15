const lista = document.getElementById("miLista");
const elementosLi = lista.children;

console.log("Texto de los elementos li:");
for (let li of elementosLi) {
    console.log(li.textContent);
}