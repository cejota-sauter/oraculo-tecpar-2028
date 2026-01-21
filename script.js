const avatarImg = document.getElementById("avatar");
const responseText = document.getElementById("response-text");
const inputField = document.getElementById("user-question");
const askButton = document.getElementById("ask-button");

// 2. Função de Efeito de Digitação
function typeWriter(elementId, text, speed = 30) {
    let i = 0;
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.innerHTML = "";
    avatarImg.classList.add("thinking");

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            avatarImg.classList.remove("thinking");
        }
    }
    type();
}

// No seu script.js, substitua a função askOracle por isso:
async function askOracle() {
    const question = inputField.value;
    if (!question) return;

    inputField.value = ""; 
    typeWriter("response-text", "Consultando os ecos do presente...");

    try {
        const response = await fetch('/api/oracle', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question: question })
        });

        const data = await response.json();
        typeWriter("response-text", data.text);

    } catch (error) {
        typeWriter("response-text", "Houve uma interferência na conexão.");
    }
}

// 4. Event Listeners (Garantindo que o botão responda)
if (askButton) {
    askButton.addEventListener('click', () => {
        console.log("Botão clicado!");
        askOracle();
    });
}

if (inputField) {
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') askOracle();
    });
}

// 5. Inicialização da Interface
window.onload = () => {
    const container = document.getElementById('oracle-main-container');
    const intro = document.getElementById('intro-sequence');
    
    if (container) container.style.display = 'none';

    setTimeout(() => {
        if (intro) intro.style.display = 'none';
        if (container) container.style.display = 'flex';

        const params = new URLSearchParams(window.location.search);
        const question = params.get('pergunta');

        if (question) {
            inputField.value = decodeURIComponent(question);
            askOracle();
        } else {
            typeWriter("response-text", "TecPar e Sauter convidam você para o futuro. O que deseja saber sobre 2028?");
        }
    }, 6000);
};