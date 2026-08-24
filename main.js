// Localiza o campo onde a senha será exibida
const campoSenha = document.querySelector("#campo-senha");

// Localiza o número que mostra o tamanho da senha
const numeroSenha = document.querySelector("#numero-senha");

// Conjuntos de caracteres
const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "#;+?!@%*&$";

// Todos os caracteres juntos (para preencher o restante da senha)
const todosCaracteres = letrasMaiusculas + numeros + simbolos;

// Tamanho inicial da senha
let tamanhoSenha = 8;

// Gera a primeira senha quando a página abrir
geraSenha();

// Função responsável por gerar a senha
function geraSenha() {
    let senha = "";

    // 1. Pega um caractere de cada grupo
    let letra = letrasMaiusculas[Math.floor(Math.random() * letrasMaiusculas.length)];
    let numero = numeros[Math.floor(Math.random() * numeros.length)];
    let simbolo = simbolos[Math.floor(Math.random() * simbolos.length)];

    // 2. Coloca os 3 em um array e embaralha a ordem
    let primeiros = [letra, numero, simbolo];
    primeiros.sort(() => Math.random() - 0.5); // embaralha

    // 3. Coloca os 3 primeiros caracteres
    senha = primeiros.join("");

    // 4. Preenche o restante com caracteres aleatórios de todos os grupos
    for (let i = 3; i < tamanhoSenha; i++) {
        let indice = Math.floor(Math.random() * todosCaracteres.length);
        senha += todosCaracteres[indice];
    }

    // Exibe a senha no campo
    campoSenha.value = senha;
}

// Diminui o tamanho da senha (mínimo agora é 3)
function diminuiTamanho() {
    if (tamanhoSenha > 3) {
        tamanhoSenha--;
    }
    numeroSenha.textContent = tamanhoSenha;
    geraSenha();
}

// Aumenta o tamanho da senha
function aumentaTamanho() {
    if (tamanhoSenha < 20) {
        tamanhoSenha++;
    }
    numeroSenha.textContent = tamanhoSenha;
    geraSenha();
}