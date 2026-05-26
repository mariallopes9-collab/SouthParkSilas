

function atualizarHora() {
    let agora = new Date();

    let hora = agora.toLocaleTimeString();

    document.getElementById("hora").innerHTML =
        "Horário atual: " + hora;
}

setInterval(atualizarHora, 1000);

let botao = document.getElementById("botao");
let doce = document.getElementById("doce");
let mensagem = document.getElementById("mensagem");
let nome = document.getElementById("nome");

let doces = [
  "img/cartman.png",
  "img/stan.png",
  "img/kenny.png",
  "img/kyle.png",
  "img/butters.png",
  "img/wendy.png"
];

botao.addEventListener("click", function () {

    let sorteio =
        doces[Math.floor(Math.random() * doces.length)];

    doce.innerHTML = `<img src="${sorteio}">`;

    doce.classList.add("animar");

    setTimeout(() => {
        doce.classList.remove("animar");
    }, 500);
});


doce.addEventListener("mouseover", function () {
    doce.style.transform = "scale(1.3)";
});

doce.addEventListener("mouseout", function () {
    doce.style.transform = "scale(1)";
});

botao.addEventListener("mousedown", function () {
    botao.style.backgroundColor = "#25a719ff";
});


botao.addEventListener("mouseup", function () {
    botao.style.backgroundColor = "#e48f2eff";
});


nome.addEventListener("focus", function () {
    nome.style.border = "2px solid #4fbeffff";
    nome.style.backgroundColor = "#ddfbffff";
});

nome.addEventListener("blur", function () {
    nome.style.border = "2px solid #641e2aff";
    nome.style.backgroundColor = "white";
});


let nomesPersonagens = [
    "Cartman",
    "Stan",
    "Kenny",
    "Kyle",
    "Butters",
    "Wendy"
];

botao.addEventListener("click", function () {

    let sorteio =
        Math.floor(Math.random() * doces.length);

    doce.innerHTML =
        `<img src="${doces[sorteio]}">`;

    let personagem =
        nomesPersonagens[sorteio];

    mensagem.innerHTML =
        nome.value + ", seu personagem é: " +
        personagem + "!";

    // animação
    doce.classList.add("animar");

    setTimeout(() => {
        doce.classList.remove("animar");
    }, 500);

});