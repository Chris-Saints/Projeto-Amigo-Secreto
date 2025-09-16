let amigos = [];

function adicionar() {
    let amigo = document.getElementById('nome-amigo');
    if(amigo.value == ''){
        alert('Informe o nome do amigo.');
        return;
    }

    let lista = document.getElementById('lista-amigos');
    if (amigo.value == lista.textContent) {
        alert('Esse nome ja existe!');
        return;
    }
    amigos.push(amigo.value);

    if (lista.textContent == ''){
        lista.textContent = amigo.value;
        amigo.value = '';
    
    } else{
        lista.textContent = lista.textContent + ', ' + amigo.value;
        amigo.value = '';
    }

    atualizarLista();
    atualizarSorteio();

}

function sortear() {
    if (amigos.length < 4) {
        alert('Adicione pelo menos 4 amigos.');
        return;
    }
    embaralha(amigos);
    let sorteio = document.getElementById('lista-sorteio');

    for(let i = 0; i < amigos.length; i++){
        if(i == amigos.length - 1){
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] + '-->' + amigos[0] + '<br>';
        } else {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] + '-->' + amigos[i + 1] + '<br>';
        }

    }
}

function excluirAmigo(index) {
    amigos.splice(index, 1);
    atualizarLista();
    atualizarSorteio();
}


function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function atualizarSorteio() {
    let sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = '';
}


function atualizarLista() {
    let lista = document.getElementById('lista-amigos');
    lista.innerHTML = '';


    for (let i = 0; i < amigos.length; i++) {
        // Cria um elemento de parágrafo para cada amigo
        let paragrafo = document.createElement('p');
        paragrafo.textContent = amigos[i];
       
        // Adiciona um evento de clique para excluir o amigo
        paragrafo.addEventListener('click', function() {
            excluirAmigo(i);
        });


        // Adiciona o parágrafo à lista
        lista.appendChild(paragrafo);
    }
}

function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';

}




// Declarando uma variável do tipo array
let minhaLista = [];

// Adicionando elementos com push
minhaLista.push(1, 2, 3);
console.log("Adicionando elementos:", minhaLista);

// Criando uma nova variável
let outrosNumeros = [4, 5, 6];

// Concatenando arrays
let novaLista = minhaLista.concat(outrosNumeros);
console.log("Juntando Arrays:", novaLista);

// Removendo o último elemento
novaLista.pop();
console.log("Desafio 4:", novaLista);


function embaralharArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
  
  // Embaralhando novaLista
  novaLista = embaralharArray(novaLista);
  console.log("Embaralhando a Lista:", novaLista);

  
// Função para remover duplicatas de um array
function removerDuplicatas(array) {
    return [...new Set(array)];
  }
  
  // Testando a função com novaLista
  let novaListaSemDuplicatas = removerDuplicatas(novaLista);
  console.log("Remover duplicatas:", novaListaSemDuplicatas);




function validacaoNumero(numero) {
    if(numero > 0){
        console.log(`O numero ${numero} é positivo.`);
    } else if (numero < 0) {
        console.log(`O numero ${numero} é negativo.`);
    } else {
        console.log(`O numero ${numero} não tem valor.`);
    }
}
validacaoNumero(0);

function validacaoIdade(idade) {
    if(idade >= 18){
        console.log(`João é maior de idade.`);
    } else {
        console.log(`João é menor de idade.`);
    }
}
validacaoIdade(4);

function validacaoString(linha) {
    linha = '';
    if(linha == ''){
        console.log(`Essa String esta vazia.`);
    } else {
        console.log(`Essa String não esta vazia.`);
    }
}
validacaoString();

function validacaoBissexto(bissexto) {
    bissexto = prompt('Quantos dias tem esse ano?');
    if(bissexto == 365){
        console.log(`Esse não é um ano Bissexto.`);
    } else if (bissexto == 366) {
        console.log(`Esse é um ano Bissexto.`);
    } else {
        console.log(`Valor inexistente.`);
    }
}
validacaoBissexto();

function mediaNumeros(valor1, valor2) {
    let media = 0;
    if(valor1 >= 0 && valor2 >= 0) {
        media = (valor1 + valor2) / 2;
        console.log(`A média é ${media}.`);
    } else {
        console.log('Valores inválidos.');
    }
}
mediaNumeros(2, -4);

let tamanho = [];
function tamanhoArray(tamanho) {
    console.log(tamanho.length);
    if(tamanho.includes(1)) {
        console.log('A Array inclui o numero 5.');
    } else {
        console.log('A Array não inclui o numero 5.');
    }
    return console.log(tamanho[0])
}
tamanhoArray([4, 5, 5, 8]);

let letras = [];

function verificarLetras(){

}



// Função que verifica se um elemento está presente no array
function verificarElementoNoArray(arr, elemento) {
    return arr.includes(elemento);
}

// Exemplo de uso
const meuArray = [10, 20, 30, 40, 50];
const elementoProcurado = 30;

// Utilizando a função para verificar a presença do elemento no array
const elementoEstaPresente = verificarElementoNoArray(meuArray, elementoProcurado);

// Exibindo o resultado
if (elementoEstaPresente) {
    console.log(`O elemento ${elementoProcurado} está presente no array.`);
} else {
    console.log(`O elemento ${elementoProcurado} não está presente no array.`);
}


const palavras = ["apple", "banana", "orange", "grape"];
console.log("A palavra 'banana' está no array?", palavras.includes("banana"));

//saída esperada: "A palavra 'banana' está no array?" true



// Função que verifica se um objeto está presente no array
function verificarObjetoNoArray(arr, objeto) {
    return arr.some(item => JSON.stringify(item) === JSON.stringify(objeto));
}

// Array de objetos representando alunos
const alunos = [
    { id: 1, nome: 'João', idade: 20 },
    { id: 2, nome: 'Maria', idade: 22 },
    { id: 3, nome: 'Pedro', idade: 21 },
    { id: 4, nome: 'Ana', idade: 19 }
];


// Objeto que queremos verificar se está presente no array
const alunoProcurado = { id: 2, nome: 'Maria', idade: 22 };

// Utilizando a função para verificar a presença do objeto no array
const objetoEstaPresente = verificarObjetoNoArray(alunos, alunoProcurado);

// Exibindo o resultado
if (objetoEstaPresente) {
    console.log('O aluno está presente no array.');
} else {
    console.log('O aluno não está presente no array.');
}


function calcularSomaProduto(array) {
    let somaPares = 0;
    let produtoImpares = 1;

    for (let numero of array) {
        if (numero % 2 === 0) {
            somaPares += numero;
        } else {
            produtoImpares *= numero;
        }
    }

    return {
        somaPares,
        produtoImpares
    };
}

const numeros = [1, 2, 3, 4, 5];
const resultado = calcularSomaProduto(numeros);
console.log("Soma dos pares:", resultado.somaPares);
console.log("Produto dos ímpares:", resultado.produtoImpares);
