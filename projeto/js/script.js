const botao = document.getElementById("botao");
const campoNome = document.getElementById("nome");
const resultado = document.getElementById("resultado");
const lista = document.getElementById("lista");

const nomes = [];

botao.addEventListener("click", function () {
  const nomeDigitado = campoNome.value;

  if (nomeDigitado === "") {
    resultado.textContent = "Digite um nome antes de cadastrar.";
    return;
  }

  nomes.push(nomeDigitado);

  resultado.textContent = "Cadastrado: " + nomeDigitado;

  lista.innerHTML = "";

  for (let i = 0; i < nomes.length; i++) {
    lista.innerHTML += "<li>" + nomes[i] + "</li>";
  }

  campoNome.value = "";
});
