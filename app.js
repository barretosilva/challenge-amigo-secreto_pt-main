let listaDeAmigos = [];

function adicionarAmigo() {
    const inputAmigo = document.getElementById('amigo');
    const listaAmigos = document.getElementById('listaAmigos');
    
    if (inputAmigo.value === '') {
        alert('Por favor, insira um nome!');
        return;
    }

    if (listaDeAmigos.includes(inputAmigo.value)) {
        alert('Este nome já foi adicionado!');
        return;
    }

    listaDeAmigos.push(inputAmigo.value);
    
    const novoAmigo = document.createElement('li');
    novoAmigo.textContent = inputAmigo.value;
    listaAmigos.appendChild(novoAmigo);
    
    inputAmigo.value = '';
}

function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    
    if (listaDeAmigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para realizar o sorteio!');
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
    const amigoSorteado = listaDeAmigos[indiceAleatorio];
    
    resultado.textContent = `O amigo sorteado foi: ${amigoSorteado}`;
}