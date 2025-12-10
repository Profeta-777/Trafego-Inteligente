function calcular() {
    const valor = document.getElementById("carros").value;

    if (valor === "") {
        document.getElementById("resultado").innerHTML = "Por favor, digíte um número.";
        return;
    }
        const resposta = semaforos(Number(valor));

        document.getElementById("resultado").innerHTML = resposta;
}

function semaforos(qtdCarros) {
    if(qtdCarros > 20) {
        return "Luz verde por 40 segundos (muito tránsito).";
    } else if (qtdCarros > 10) {
        return "Luz verde por 25 segundos (fluxo moderado).";
    } else {
        return "Luz verde por 15 segundos (poucos carros).";
    }

}
