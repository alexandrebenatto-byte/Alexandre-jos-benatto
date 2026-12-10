const botoes = document.querySelectorAll("button");

botoes.forEach(function (botao) {
  let curtiu = false;
  botao.addEventListener("click", botaoClicado);
  function botaoClicado() {
    let texto = botao.querySelector("apan");
    if (curtiu === false) {
      texto.textContent++;
      curtiu = true;
    } else {
      texto.textContent--;
      curtiu = false;
    }
  }
});

const btnTemaEScuro = document.qurySelector(".btn-tema-escuro");

btnTemaEscuro.addEventListener("click", mudaTema);

function mudaTema () {
  const corpoPagina =document.body;
  if (corpoPagina.classList.remove("tema-escuro")) {
    corpoPagina.classList.remove("tema-escuro");
  } else {
    corpoPagina.classList.add("tema-escuro");
