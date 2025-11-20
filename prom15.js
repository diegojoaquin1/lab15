const primerArticle = document.querySelector("article");
const clonArticle = primerArticle.cloneNode(true); 

const main = document.querySelector("main");
main.appendChild(clonArticle);