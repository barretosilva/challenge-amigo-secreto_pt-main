# Amigo Secreto - Sorteador 🎁

## Descrição 📋
Sistema simples de sorteio para amigo secreto desenvolvido com HTML, CSS e JavaScript puro. O projeto permite adicionar participantes a uma lista e realizar o sorteio aleatório de um nome por vez.

## Tecnologias Utilizadas 🚀
```html
- HTML5
- CSS3
- JavaScript (ES6+)
```

## Funcionalidades 💻
```markdown
- Adicionar participantes à lista
- Validação de campos vazios
- Prevenção de nomes duplicados
- Sorteio aleatório de participantes
- Interface amigável e responsiva
```

## Como Funciona 🎯
```markdown
1. Digite o nome do participante no campo de texto
2. Clique em "Adicionar" para incluir na lista
3. Repita o processo para todos os participantes
4. Clique em "Sortear" para selecionar aleatoriamente um participante
5. O resultado será exibido na tela com a mensagem "O amigo sorteado foi: [nome]"
```

## Requisitos 📌
```markdown
- Mínimo de 2 participantes para realizar o sorteio
- Nomes não podem estar vazios
- Não são permitidos nomes duplicados
```

## Estrutura do Projeto 🛠️
```
├── index.html
├── style.css
└── app.js
```

## Código Principal 💡
```javascript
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
```
