const perguntas = [
  {
    pergunta: "Qual o nome do amor da sua vida?",
    opcoes: [],
    correta: ["erick mascarenhas conceição", "erick mascarenhas"],
    pontos: 0,
    tipo: "aberta"
  },
  {
    pergunta: "Em qual dia ele nasceu?",
    opcoes: ["30", "15", "28", "10"],
    correta: "30",
    pontos: 150
  },
  {
    pergunta: "Em qual mês ele nasceu?",
    opcoes: ["Janeiro", "Fevereiro", "Março", "Julho"],
    correta: "Janeiro",
    pontos: 150
  },
  {
    pergunta: "Em qual ano ele nasceu?",
    opcoes: ["2008", "2009", "2010", "2007"],
    correta: "2009",
    pontos: 150
  },
  {
    pergunta: "Qual a comida favorita dele?",
    opcoes: ["Churrasco", "Pizza", "Hambúrguer", "Macarrão"],
    correta: "Pizza",
    pontos: 200
  },
  {
    pergunta: "Qual é o signo dele?",
    opcoes: ["Aquário", "Peixes", "Capricórnio", "Leão"],
    correta: "Aquário",
    pontos: 200
  }
];

let perguntaAtual = 0;
let pontos = 0;
let opcaoSelecionada = null;

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const pontosEl = document.getElementById("pontos");
const resultadoEl = document.getElementById("resultado");

function carregarPergunta() {
  resultadoEl.innerText = "";
  const atual = perguntas[perguntaAtual];
  perguntaEl.innerText = atual.pergunta;
  opcoesEl.innerHTML = "";

  if (atual.tipo === "aberta") {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Digite aqui...";
    input.id = "respostaAberta";
    input.style.padding = "10px";
    input.style.width = "80%";
    opcoesEl.appendChild(input);
  } else {
    atual.opcoes.forEach(opcao => {
      const botao = document.createElement("button");
      botao.innerText = opcao;
      botao.onclick = () => selecionarOpcao(botao);
      opcoesEl.appendChild(botao);
    });
  }
}

function selecionarOpcao(botao) {
  [...opcoesEl.children].forEach(b => b.classList.remove("selecionada"));
  botao.classList.add("selecionada");
  opcaoSelecionada = botao.innerText;
}

function confirmarResposta() {
  const atual = perguntas[perguntaAtual];
  let acertou = false;

  if (atual.tipo === "aberta") {
    const resposta = document.getElementById("respostaAberta").value.trim().toLowerCase();
    if (!resposta) return alert("Digite uma resposta!");
    if (atual.correta.includes(resposta)) {
      acertou = true;
    }
  } else {
    if (!opcaoSelecionada) return alert("Escolha uma opção!");
    if (opcaoSelecionada === atual.correta) {
      acertou = true;
    }
  }

  if (acertou) {
    pontos += atual.pontos;
    resultadoEl.innerText = "💖 Resposta certa!";
  } else {
    resultadoEl.innerText = `😢 Resposta errada!`;
  }

  pontosEl.innerText = pontos;
  perguntaAtual++;
  opcaoSelecionada = null;

  if (perguntaAtual < perguntas.length) {
    setTimeout(() => carregarPergunta(), 2000);
  } else {
    setTimeout(() => {
      localStorage.setItem("pontos", pontos);
      window.location.href = "resultado.html";
    }, 2000);
  }
}

carregarPergunta();
