const btnIniciar = document.getElementById('inicio');
const btnPausar = document.getElementById('pausar');
const btnResetar = document.getElementById('reset');
const historico = document.getElementById('historico');
const tempoDisplay = document.getElementById('tempo');

let tempo = 0;
let intervalo;
let cronometroAtivo = false;

function formatarTempo(segundos){
    const minutos = Math.floor(segundos / 60);
    const segundosRestantes = segundos % 60;
    return `${minutos < 10 ? '0' + minutos : minutos}:${segundosRestantes < 10 ? '0' + segundosRestantes : segundosRestantes }`;

}

function atualizarCronometro(){
    tempoDisplay.textContent = formatarTempo(tempo);
}

btnIniciar.addEventListener('click',() => {
    if (!cronometroAtivo){
        intervalo = setInterval(()=>{
            tempo++;
            atualizarCronometro();
    },1000);
    cronometroAtivo = true;
    }else{
        clearInterval(intervalo);
        cronometroAtivo = false;

    }
});

btnPausar.addEventListener('click', () =>{
    if (cronometroAtivo){
        clearInterval(intervalo);
        cronometroAtivo = false;

        const li = document.createElement('li');
        li.textContent = `Tempo registrado:${formatarTempo(tempo)}`;
        historico.appendChild(li);
    }
});

btnResetar.addEventListener('click', () =>{
    clearInterval(intervalo);
    cronometroAtivo = false
    tempo = 0;
    atualizarCronometro();
});

atualizarCronometro();