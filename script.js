const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");

btnSim.addEventListener("click", aceitar);
btnNao.addEventListener("mouseover", desviar);
btnNao.addEventListener("click", desviar);

function aceitar(){
    alert("Você aceitou namorar comigo!");
    location.href = "https://music.youtube.com/watch?v=YfQyib_nxtw&list=RDAMVMF19PnbWigSA";
}

function desviar(){
btnNao.style.position = "absolute";
btnNao.style.bottom = variacao(10, 90);
btnNao.style.left = variacao(10, 90);

console.log("opa, desviei...");
}

function variacao(min, max){
    return (Math.random() * (max - min) + min) + "%";
}