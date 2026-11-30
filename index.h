cost botoes = document.querySelectorAll("button")

botoes.forEach(function (botao){
let curtiu = false;
botao.addEventListener("click", botaoClicado),
function botaoClicado(){
let texto = botao.qurySelector("span");
if (curtiu === false){
 texto.texCont++;
 curtiu = true;
 }else{
 texto.texContent--;
 curtiu = falso;
  }
 }
});

const btnTema Escuro = document.querySelector(".btn-tema-eacuro");

btnTemaEscuro.addEventiListener("click", mudaTema);

function mudaTema() {
const corpoPagina = documento.body;
if(corpoPagina.classList.contains("tema-escuro")) {
 corpPagina.classList.remove("tema-escuro");
} else {
 corpoPagina.classList.add("tema-escuro");
 }
}
