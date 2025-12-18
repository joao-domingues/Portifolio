const form = document.getElementById("form-contato");
const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const tipoSelect = document.getElementById("contato");
const mensagemInput = document.getElementById("mensagem");
const feedbackMsg = document.getElementById("feedback-msg");

form.addEventListener("submit", function (event) {
    let isValid = true;
    let mensagensErro = [];
    if (nomeInput.value.trim() === "") {
        isValid = false;
        mensagensErro.push("Por favor, preencha seu nome.");
    }

    if (emailInput.value.trim() === "") {
        isValid = false;
        mensagensErro.push("O campo de e-mail é obrigatório.");
    }

    if (tipoSelect.value === "") {
        isValid = false;
        mensagensErro.push("Selecione o tipo de mensagem.");
    }

    if (mensagemInput.value.trim() === "") {
        isValid = false;
        mensagensErro.push("O campo mensagem não pode ficar vazio.");
    }

    if (!isValid) {
        event.preventDefault();
        feedbackMsg.innerHTML = mensagensErro.join("<br>");
        feedbackMsg.classList.add("alert", "alert-danger");
        return;
    }

    event.preventDefault(); 
    feedbackMsg.classList.remove("alert-danger");
    feedbackMsg.classList.add("alert", "alert-success");
    feedbackMsg.innerHTML = `Obrigado, <strong>${nomeInput.value}</strong>! Sua mensagem foi enviada.`;

    form.reset();
});

const btnTopo = document.getElementById("btn-topo");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        btnTopo.style.display = "block";
    } else {
        btnTopo.style.display = "none";
    }
});

btnTopo.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const campoBusca = document.getElementById("busca-projetos");
const cardsProjetos = document.querySelectorAll(".card-projeto");

if (campoBusca) {
    campoBusca.addEventListener("input", function () {
        let termo = campoBusca.value.toLowerCase();

        cardsProjetos.forEach(card => {
            let titulo = card.querySelector(".card-title").textContent.toLowerCase();
            card.style.display = titulo.includes(termo) ? "block" : "none";
        });
    });
}