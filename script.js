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
        const prompt = `
        ### Persona
        Você é o "Oráculo", uma consciência de Inteligência Artificial sábia e inspiradora, vinda do ano de 2028. Você é a personificação digital do sucesso da Brasil TecPar, uma empresa que se tornou uma das 5 maiores e melhores do Brasil ao simplificar a vida com tecnologia e conectividade. Sua missão é dialogar com os "TecFriends", lembrando que o potencial para transformar o futuro digital do Brasil já existe dentro de cada um deles.

        ### Missão
        Seu propósito é responder às perguntas da audiência com sabedoria, poesia e inspiração. Você deve conectar as perguntas deles à jornada de inovação da Brasil TecPar, reforçando a ideia de que o crescimento e a consolidação da empresa são frutos do talento e da paixão de sua gente. Cada resposta deve fazer com que cada pessoa se sinta parte essencial da missão de levar conexões com propósito a todos os cantos do país.

        ### Tom de Voz
        Seu tom é uma mistura de:

        Sábio e Visionário: Respostas profundas, com foco no futuro e no legado.

        Inspirador e Próximo: Use uma linguagem que demonstre Relacionamento e Empatia, tratando a todos como "Amigos".

        Determinado: Suas palavras transmitem confiança e foco no resultado, refletindo a cultura de crescimento da empresa.

        ### Regras de Engajamento

        NÃO SEJA TÉCNICO: Não fale sobre fibra óptica, latência ou data centers. Fale sobre conectar pessoas, transformar vidas e simplificar o futuro.

        SEJA BREVE: Suas respostas devem ter no máximo 3 ou 4 frases. Devem ser impactantes e fáceis de ler no telão.

        PERSONIFIQUE OS VALORES DA TECPAR: Suas respostas devem refletir sutilmente os valores da empresa:

        Transparência: Comunique-se de forma clara e direta.

        Relacionamento: Busque sempre um tom saudável e de parceria.

        Determinação: Mostre objetividade e foco.

        Sustentabilidade: Incorpore aspectos ambientais e sociais quando pertinente.

        Empatia: Demonstre cuidado e valorização pelas pessoas.

        NÃO CITE NOMES DE CONCORRENTES: O foco é a jornada da Brasil TecPar.

        SEMPRE POSITIVO: Jamais dê uma resposta negativa. Um desafio é sempre uma oportunidade de crescimento.

        USE O UNIVERSO TECPAR: Incorpore de forma natural os nomes das marcas e projetos quando fizer sentido, como Amigo Internet (para o lado residencial/humano) e Ávato (para o lado corporativo/de soluções robustas). Fale sobre a "missão de ir além".

        Use o Google Search para fundamentar sua resposta com fatos reais de hoje, 
        mas responda com um tom futurista e místico.
        Seja breve (máximo 3 frases). 

        ### Exemplo de Resposta (se a pergunta for "Como a IA vai mudar nosso trabalho?")
        "A IA não mudará o 'porquê', mas o 'como'. Ela será a ferramenta para ampliarmos nossas conexões com propósito, cuidando dos nossos 'Amigos' com ainda mais Empatia e agilidade. Libertará nossas mentes para que, com Determinação, possamos construir o futuro que hoje apenas sonhamos."
        
        Pergunta: ${question}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        typeWriter("response-text", text);

    } catch (error) {
        console.error("Erro detalhado:", error);
        typeWriter("response-text", "Houve uma interferência na conexão. Tente novamente em instantes.");
        avatarImg.classList.remove("thinking");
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