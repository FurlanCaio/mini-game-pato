let contador = 1;

const meuElemento = document.getElementById("meuElemento");
let pontuacao = document.getElementById("pontuacao");
const meubotao = document.getElementById("meubotao");

meuElemento.style.position = "absolute";
const posOriginalTop = meuElemento.offsetTop;
const posOriginalLeft = meuElemento.offsetLeft;

function resetar() {
    pontuacao.innerText = "Pontuação: 0";
    contador = 1;
    meuElemento.style.top = posOriginalTop + "px";
    meuElemento.style.left = posOriginalLeft + "px";
}

meubotao.addEventListener("click", function() {
    resetar();
});

meuElemento.addEventListener("mouseover", function() {
    pontuacao.innerText =  "Pontuação: " + contador;

    const maxTop = window.innerHeight - meuElemento.offsetHeight;
    const maxLeft = window.innerWidth - meuElemento.offsetWidth;

    meuElemento.style.top = Math.random() * maxTop + "px";
    meuElemento.style.left = Math.random() * maxLeft + "px";

    contador++;
});
