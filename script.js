document.getElementById("titulo").innerText = "Olá Mundo!";


function mudarCor() {
    document.getElementById("paragrafo").style.backgroundColor = "yellow";
}

function mostrarValor() {
    let valor = document.getElementById("inputTexto").value;
    alert(valor);
}

function adicionarItem() {
    let ul = document.getElementById("lista");
    let li = document.createElement("li");
    li.innerText = "Novo Item";
    ul.appendChild(li);
}

function removerItem() {
    let ul = document.getElementById("lista");
    ul.removeChild(ul.lastElementChild);
}

function trocarImagem() {
    document.getElementById("imagem").src =
        "https://via.https://plus.unsplash.com/premium_photo-1669828831467-bc0b867e2947?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDI4fDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D.com/200";
}

let div = document.getElementById("minhaDiv");
if (!div.classList.contains("ativa")) {
    div.classList.add("ativa");
}

let contador = 0;
function aumentar() {
    contador++;
    document.getElementById("contador").innerText = contador;
}

function esconder(el) {
    el.style.display = "none";
}

function trocarTodosParagrafos() {
    let ps = document.querySelectorAll("p");
    ps.forEach(p => p.innerText = "Texto alterado!");
}

function numeroAleatorio() {
    let num = Math.floor(Math.random() * 100);
    document.getElementById("random").innerText = num;
}

function validar() {
    let nome = document.getElementById("nome");
    if (nome.value === "") {
        nome.style.border = "2px solid red";
    }
}

function opacidade(img) {
    img.style.opacity = "0.5";
}
function voltarOpacidade(img) {
    img.style.opacity = "1";
}

document.addEventListener("keydown", function(event) {
    console.log("Tecla:", event.keyCode);
});

function modoNoturno() {
    document.body.classList.toggle("dark");
}

let segundos = 0;
setInterval(() => {
    segundos++;
    document.getElementById("cronometro").innerText = segundos + "s";
}, 1000);

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        console.log("Botão clicado!");
    });
});

let novoP = document.createElement("p");
novoP.innerText = "Parágrafo criado!";
let ref = document.getElementById("referencia");
document.body.insertBefore(novoP, ref);

function mostrarSelect() {
    let valor = document.getElementById("meuSelect").value;
    document.getElementById("resultadoSelect").innerText = valor;
}

function cursor(btn) {
    btn.style.cursor = "pointer";
}

function adicionarTarefa() {
    let tarefa = document.getElementById("tarefa").value;
    let li = document.createElement("li");
    li.innerText = tarefa;
    li.onclick = function () {
        li.style.textDecoration = "line-through";
    };
    document.getElementById("listaTarefas").appendChild(li);
}

if (window.innerWidth < 768) {
    console.log("Mobile");
} else {
    console.log("Desktop");
}

function accordion(id) {
    let el = document.getElementById(id);
    el.style.display = el.style.display === "block" ? "none" : "block";
}

function mudarLargura(el) {
    el.style.width = "400px";
}

function limpar() {
    document.getElementById("meuForm").reset();
}

function mudarCorTexto() {
    let cor = document.getElementById("corInput").value;
    document.getElementById("textoCor").style.color = cor;
}

function verificarTermos() {
    let check = document.getElementById("termos");
    document.getElementById("enviar").disabled = !check.checked;
}

setInterval(() => {
    let agora = new Date();
    document.getElementById("relogio").innerText =
        agora.toLocaleTimeString();
}, 1000);

function criarTabela() {
    let div = document.getElementById("tabelaDiv");
    let table = document.createElement("table");
    for (let i = 0; i < 2; i++) {
        let tr = document.createElement("tr");
        for (let j = 0; j < 2; j++) {
            let td = document.createElement("td");
            td.innerText = "Celula";
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    div.innerHTML = "";
    div.appendChild(table);
}

let curtidas = 0;
function curtir() {
    curtidas++;
    document.getElementById("likes").innerText = curtidas;
}