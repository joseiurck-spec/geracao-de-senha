const campoSenha = document.querySelector("#campo-senha");

const botaoGerar = document.querySelector("#botao-gerar");

const botaoMenos = document.querySelector("#botao-menos");
const botaoMais = document.querySelector("#botao-mais");

const textoQuantidade = document.querySelector(
    ".parametro-senha__texto"
);



const checkboxMaiusculo = document.querySelector("#maiusculo");

const checkboxMinusculo = document.querySelector("#minusculo");

const checkboxNumero = document.querySelector("#numero");

const checkboxSimbolo = document.querySelector("#simbolo");


let quantidadeCaracteres = 12;

const letrasMaiusculas =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const letrasMinusculas =
    "abcdefghijklmnopqrstuvwxyz";

const numeros =
    "0123456789";

const simbolos =
    "!@#$%&*?";


function caractereAleatorio(caracteres) {

    const indice =
        Math.floor(Math.random() * caracteres.length);

    return caracteres[indice];
}

function embaralharSenha(senha) {

    const caracteres = senha.split("");

    for (let i = caracteres.length - 1; i > 0; i--) {

        const j =
            Math.floor(Math.random() * (i + 1));

        [caracteres[i], caracteres[j]] =
            [caracteres[j], caracteres[i]];
    }

    return caracteres.join("");
}


function gerarSenha() {

    let caracteresDisponiveis = "";

    let senha = "";

    if (checkboxMaiusculo.checked) {

        caracteresDisponiveis += letrasMaiusculas;

        // Pelo menos UMA maiúscula
        senha += caractereAleatorio(
            letrasMaiusculas
        );
    }

    if (checkboxMinusculo.checked) {

        caracteresDisponiveis += letrasMinusculas;

        // Pelo menos UMA minúscula
        senha += caractereAleatorio(
            letrasMinusculas
        );
    }

    if (checkboxNumero.checked) {

        caracteresDisponiveis += numeros;

        // Pelo menos UM número
        senha += caractereAleatorio(
            numeros
        );
    }


    if (checkboxSimbolo.checked) {

        caracteresDisponiveis += simbolos;

        // Pelo menos UM símbolo
        senha += caractereAleatorio(
            simbolos
        );
    }

    if (caracteresDisponiveis === "") {

        campoSenha.value = "";

        return;
    }



    while (senha.length < quantidadeCaracteres) {

        senha += caractereAleatorio(
            caracteresDisponiveis
        );
    }

    senha = embaralharSenha(senha);

    campoSenha.value = senha;

    calcularForca(senha);
}


function calcularForca(senha) {

    const forca =
        document.querySelector(".forca");

    const entropia =
        document.querySelector(".entropia");


    let tiposSelecionados = 0;


    if (checkboxMaiusculo.checked) {
        tiposSelecionados++;
    }

    if (checkboxMinusculo.checked) {
        tiposSelecionados++;
    }

    if (checkboxNumero.checked) {
        tiposSelecionados++;
    }

    if (checkboxSimbolo.checked) {
        tiposSelecionados++;
    }


    const tamanho = senha.length;


    const pontos =
        tamanho + (tiposSelecionados * 5);


    // Remove classes anteriores

    forca.classList.remove(
        "fraca",
        "media",
        "forte"
    );

    if (pontos < 20) {

        forca.classList.add("fraca");

        entropia.textContent =
            "Senha fraca";
    }

    else if (pontos < 35) {

        forca.classList.add("media");

        entropia.textContent =
            "Senha média";
    }



    else {

        forca.classList.add("forte");

        entropia.textContent =
            "Senha forte";
    }
}


botaoMenos.addEventListener(
    "click",
    function () {

        if (quantidadeCaracteres > 8) {

            quantidadeCaracteres--;

            textoQuantidade.textContent =
                quantidadeCaracteres;

            gerarSenha();
        }

    }
);



botaoMais.addEventListener(
    "click",
    function () {

        if (quantidadeCaracteres < 30) {

            quantidadeCaracteres++;

            textoQuantidade.textContent =
                quantidadeCaracteres;

            gerarSenha();
        }

    }
);

botaoGerar.addEventListener(
    "click",
    function () {

        gerarSenha();

    }
);



checkboxMaiusculo.addEventListener(
    "change",
    gerarSenha
);

checkboxMinusculo.addEventListener(
    "change",
    gerarSenha
);

checkboxNumero.addEventListener(
    "change",
    gerarSenha
);

checkboxSimbolo.addEventListener(
    "change",
    gerarSenha
);

gerarSenha();

