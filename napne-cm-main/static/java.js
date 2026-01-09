// Abrir e fechar o menu de acessibilidade
document.querySelector('.botao-acessibilidade').addEventListener('click', function () {
    const panel = document.querySelector('.painel-acessibilidade');
    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
});

function DislexiaFont() {
    const body = document.body;
    if (body.classList.contains('dislexia-font')) {
      body.classList.remove('dislexia-font'); 
    } else {
      body.classList.add('dislexia-font'); 
    }
}
function destacarTitulos() {
    // Seleciona todos os títulos 
    const todosTitulos = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    // Verifica se os títulos já estão destacados
    const jaDestacados = todosTitulos[0]?.classList.contains('titulo-destaque');
    // Adiciona ou remove o destaque
    if (jaDestacados) {
        todosTitulos.forEach(titulo => {
            titulo.classList.remove('titulo-destaque');
        });
    } else {
        todosTitulos.forEach(titulo => {
            titulo.classList.add('titulo-destaque');
        });
    }
}
function destacarLinks() {
    // Seleciona todos os links na página
    const todosLinks = document.querySelectorAll('a');
    // Verifica se algum link já tem a classe destaque-links
    const umLink = todosLinks[0].classList.contains('destaque-links');
    // Se os links já estão destacados remove o destaque
    if (umLink) {
        todosLinks.forEach(link => {
            link.classList.remove('destaque-links');
        });
    } else {
        // Se os links não estão destacados vai adicionar o destaque
        todosLinks.forEach(link => {
            link.classList.add('destaque-links');
        });
    }
}

const perguntasF = document.querySelectorAll(".perguntas-frequentes");

perguntasF.forEach((perguntaFrequente) => {
    const pergunta = perguntaFrequente.querySelector(".pergunta");
    const icone = pergunta.querySelector("i");
    const resposta = perguntaFrequente.querySelector(".resposta");

    pergunta.addEventListener("click", () => {
        // Fechar todas as outras respostas
        perguntasF.forEach((outroPerguntaFrequente) => {
            const outraResposta = outroPerguntaFrequente.querySelector(".resposta");
            const outroIcone = outroPerguntaFrequente.querySelector("i");

            // Fechar as respostas e mostrar ícones de "+" em outras perguntas
            if (outroPerguntaFrequente !== perguntaFrequente) {
                outraResposta.classList.remove("mostrar");
                outroIcone.classList.add("fa-circle-plus");
                outroIcone.classList.remove("fa-circle-minus");
            }
        });

        // Alternar a visibilidade da resposta clicada
        resposta.classList.toggle("mostrar");

        // Alternar o ícone entre "+" e "-"
        icone.classList.toggle("fa-circle-plus");
        icone.classList.toggle("fa-circle-minus");
    });
});


// Controle de contraste
const botao = document.getElementById('contrastebutton');
const imagem = document.getElementById('imagem'); // Certifique-se de que existe um elemento com id 'imagem'
let contrasteEstado = 0;

botao.onclick = () => {
    const body = document.body;
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');

    switch (contrasteEstado) {
        case 0: // Contraste 1
        body.style.backgroundColor = "#000000";
        if (header) header.style.backgroundColor = "#000000"; // Fundo do header
        if (footer) footer.style.backgroundColor = "#000000"; // Fundo do footer
        
        // Mudar a cor do h2 com o id 'acessibilidade' para #003F86
        const h2 = document.getElementById('acessibilidade');
        if (h2) h2.style.color = "#003F86";

        // Exclui o h2 com id 'acessibilidade' da alteração de cor
        document.querySelectorAll('body *:not(header):not(header *):not(#acessibilidade)').forEach(element => {
            element.style.color = "#FFFFFF";
        });

        document.querySelectorAll('header *').forEach(element => {
            element.style.color = "#000000";
        });

        document.querySelectorAll('header a').forEach(link => {
            link.style.color = "#FFFFFF";
        });

        const imagens = document.querySelectorAll('img');
        imagens.forEach(imagem => {
            imagem.style.filter = "contrast(200%)";
        });

        botao.textContent = "Baixa Visão";
        contrasteEstado = 1;
        break;
        case 1: // Contraste 2
        body.style.backgroundColor = "#003366";
        if (header) header.style.backgroundColor = "#003366"; // Fundo do header
        if (footer) footer.style.backgroundColor = "#003366"; // Fundo do footer
        document.querySelectorAll('body *').forEach(element => {
            element.style.color = "#f08b43";
        });
        document.querySelectorAll('img').forEach(imagem => {
            imagem.style.filter = "saturate(150%)";
        });
        botao.textContent = "Daltonismo";
        contrasteEstado = 2;
        break;
        case 2: // Contraste 3
        body.style.backgroundColor = "#000000";
        if (header) header.style.backgroundColor = "#000000"; // Fundo do header
        if (footer) footer.style.backgroundColor = "#000000"; // Fundo do footer
        
        // Altera a cor de todos os elementos, exceto o h2 com id 'acessibilidade'
        document.querySelectorAll('body *:not(header):not(header *):not(#acessibilidade)').forEach(element => {
            element.style.color = "#FFFFE0";
        });
        
        // Mantém a cor do h2 com id 'acessibilidade' como #003F86
        const h2Acessibilidade = document.querySelector('#acessibilidade');
        if (h2Acessibilidade) {
            h2Acessibilidade.style.color = "#003F86";
        }

        document.querySelectorAll('header *').forEach(element => {
            element.style.color = "#000000";
        });
        
        document.querySelectorAll('header a').forEach(link => {
            link.style.color = "#FFFFE0";
        });
        
        document.querySelectorAll('img').forEach(imagem => {
            imagem.style.filter = "none";
        });

        botao.textContent = "Fotofobia";
        contrasteEstado = 3;
        break;
        case 3: // Contraste 4
        body.style.backgroundColor = "#FFFF99";
        if (header) header.style.backgroundColor = "#FFFF99"; // Fundo do header
        if (footer) footer.style.backgroundColor = "#FFFF99"; // Fundo do footer
        document.querySelectorAll('body *').forEach(element => {
            element.style.color = "#000000";
        });
        document.querySelectorAll('img').forEach(imagem => {
            imagem.style.filter = "none";
        });
        botao.textContent = "Cegueira Parcial";
        contrasteEstado = 4;
        break;
        default: // Padrão
        body.style.backgroundColor = "";
        if (header) header.style.backgroundColor = ""; // Restaura o fundo padrão
        if (footer) footer.style.backgroundColor = ""; // Restaura o fundo padrão
        document.querySelectorAll('body *').forEach(element => {
            element.style.color = "";
        });
        document.querySelectorAll('img').forEach(imagem => {
            imagem.style.filter = "none"; // Restaura o filtro para as imagens
        });
        botao.textContent = "Padrão";
        contrasteEstado = 0;
        break;
    }
};

// ampliar texto
const zoomButton = document.getElementById('zoom-text');

let currentFontSize = 16; 
let clickCount = 0;       
const maxClicks = 5;       // Permitir 5 cliques para aumentar o texto

zoomButton.addEventListener('click', () => {
    const allTextElements = document.querySelectorAll('body *');

    clickCount++;

    if (clickCount <= maxClicks) {
        // Aumenta o tamanho da fonte a cada clique
        currentFontSize += 2;
    } else {
        // No sexto clique, volta ao tamanho original e reseta os cliques
        currentFontSize = 16;
        clickCount = 0;
    }

    // Aplica o novo tamanho a todos os elementos de texto, exceto <h1>
    allTextElements.forEach(element => {
        if (element.childNodes.length && element.childNodes[0].nodeType === Node.TEXT_NODE) {
            // Verifica se o elemento não é <h1>
            if (element.tagName !== 'H1') {
                element.style.fontSize = `${currentFontSize}px`;
            }
        }
    });
});


// Modal 
const abrirModal = document.getElementById("abrirModal");
const modalContainer = document.getElementById("modalContainer");
const buttonFechar = document.getElementById("buttonFechar");

abrirModal.addEventListener("click",()=>{
    modalContainer.classList.add("aparecer");
});
buttonFechar.addEventListener("click",()=>{
    modalContainer.classList.remove("aparecer");
});