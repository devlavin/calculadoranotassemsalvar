document.getElementById('nota').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        adicionarNota();
    }
});
document.getElementById('nota').addEventListener('click', function() {
    document.getElementById('resultado').innerHTML = '';
});

let notas = [];
function adicionarNota(){
    let valor = Number(document.getElementById('nota').value);
    notas.push(valor);
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('notas-adicionadas').innerHTML = `<p>${notas.join(', ')}</p>`;
    document.getElementById('nota').value = '';
}

function calcular(){
    let soma = 0;

    for(let i = 0; i < notas.length; i++){
        soma += notas[i];
    }

    let media = 0;
    media = soma / notas.length;

    if (media > 6){
        document.getElementById('resultado').innerHTML = 
        `<p>Notas: ${notas.join(', ')}</p>
        <p class="aprovado">Média: ${media.toFixed(1)} - APROVADO!</p>`;
    } else {
        document.getElementById('resultado').innerHTML = 
        `<p>Notas: ${notas.join(', ')}</p>
        <p class="reprovado">Média: ${media.toFixed(1)} - REPROVADO!</p>`;
    }
    notas = [];
    document.getElementById('notas-adicionadas').innerHTML = '';
}
