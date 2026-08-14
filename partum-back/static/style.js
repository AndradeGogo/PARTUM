lucide.createIcons();

/* MODAIS */

function abrirModal(id){
document.getElementById(id).style.display = "block";
}

function fecharModal(id){
document.getElementById(id).style.display = "none";
}

window.onclick = function(event){

if(event.target.classList.contains("modal")){
event.target.style.display = "none";
}

}

/* SCROLL */

function scrollDireitos(){

document.getElementById("direitos")
.scrollIntoView({
behavior:"smooth"
});

}

/* CONTADORES */

const contadores = document.querySelectorAll(".contador");

const iniciarContadores = () => {

contadores.forEach(contador => {

const target = +contador.getAttribute("data-target");

const atualizar = () => {

const valorAtual = +contador.innerText.replace("+","");

const incremento = target / 100;

if(valorAtual < target){

contador.innerText = `${Math.ceil(valorAtual + incremento)}`;

setTimeout(atualizar,20);

}else{

contador.innerText = `+${target}`;

}

};

atualizar();

});

};

const observer = new IntersectionObserver((entries)=>{

if(entries[0].isIntersecting){

iniciarContadores();

}

},{
threshold:0.5
});

observer.observe(document.querySelector(".estatisticas"));

/* ANIMAÇÃO SCROLL */

const elementos = document.querySelectorAll(
".card, .relato-card, .timeline-item, .stat-item"
);

const observerAnimacao = new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.2
});

elementos.forEach((el)=>{

el.classList.add("hidden");

observerAnimacao.observe(el);

});