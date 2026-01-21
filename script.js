import { GoogleGenerativeAI } from "@google/generative-ai";

// 1. Configuração Inicial
const API_KEY = process.env.API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

// Usamos gemini-1.5-flash por ser o mais estável para Grounding no momento
const model = genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash", 
    tools: [
        {
          googleSearch: {}, 
        },
    ],
});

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

// 3. Função Principal de Pergunta
async function askOracle() {
    const question = inputField.value;
    if (!question) return;

    console.log("Iniciando consulta ao Oráculo..."); // Para debug no F12
    inputField.value = ""; 
    typeWriter("response-text", "Consultando os ecos do presente e vislumbrando o futuro...");

    try {
        // Em vez de chamar o Google, chamamos nossa própria rota local
        const response = await fetch('/api/oracle', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question: question })
        });

        const data = await response.json();
        
        if (data.text) {
            typeWriter("response-text", data.text);
        } else {
            throw new Error(data.error);
        }

    } catch (error) {
        console.error("Erro:", error);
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