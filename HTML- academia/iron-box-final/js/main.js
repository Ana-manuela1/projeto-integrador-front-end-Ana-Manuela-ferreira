
/*
PLANEJAMENTO DO PROGRAMA
Tema: Sistema de informações das unidades da academia Iron Box.
Entrada: Pesquisa digitada pelo usuário e cliques nos botões.
Processamento: Classificar unidades, filtrar dados e calcular totais.
Saída: Lista de unidades, resumo e gráfico de alunos.
*/

// ==========================================
// 1. DADOS DAS UNIDADES
// ==========================================

const unidades = [
  {
    nome: "Centro",
    alunos: 320,
    modalidade: "Musculação",
    horario: "06h às 22h"
  },
  {
    nome: "Zona Sul",
    alunos: 270,
    modalidade: "Funcional",
    horario: "06h às 22h"
  },
  {
    nome: "Litoral",
    alunos: 190,
    modalidade: "Musculação",
    horario: "06h às 21h"
  },
  {
    nome: "Jardim",
    alunos: 150,
    modalidade: "Funcional",
    horario: "07h às 21h"
  },
  {
    nome: "Bancários",
    alunos: 100,
    modalidade: "Musculação",
    horario: "06h às 20h"
  }
];

// ==========================================
// 2. FUNÇÕES E ESTRUTURAS DE DECISÃO
// ==========================================

// Classifica a unidade pela quantidade de alunos.
function classificarUnidade(alunos) {
  if (alunos >= 250) {
    return "Unidade de grande porte";
  } else if (alunos >= 150) {
    return "Unidade de médio porte";
  } else {
    return "Unidade de pequeno porte";
  }
}

// Formata o nome da modalidade usando switch.
function formatarModalidade(modalidade) {
  switch (modalidade) {
    case "Musculação":
      return "Treinamento de musculação";

    case "Funcional":
      return "Treinamento funcional";

    default:
      return "Modalidade não identificada";
  }
}

// Processa os dados usando for...of e acumulador.
function processarUnidades(lista) {
  let totalAlunos = 0;

  for (const unidade of lista) {
    totalAlunos += Number(unidade.alunos);
  }

  return totalAlunos;
}

// Conta as unidades usando while.
function contarUnidades(lista) {
  let contador = 0;
  let indice = 0;

  while (indice < lista.length) {
    contador++;
    indice++;
  }

  return contador;
}

// Exemplo de variável com escopo local.
function calcularMedia(total, quantidade) {
  const media = quantidade > 0 ? total / quantidade : 0;
  return media;
}

// ==========================================
// 3. MÉTODOS DE ARRAY
// ==========================================

// map: cria uma lista apenas com os nomes.
const nomesUnidades = unidades.map(function (unidade) {
  return unidade.nome;
});

// filter: seleciona unidades que oferecem musculação.
const unidadesMusculacao = unidades.filter(function (unidade) {
  return unidade.modalidade === "Musculação";
});

// reduce: calcula o total de alunos.
const totalAlunos = unidades.reduce(function (total, unidade) {
  return total + Number(unidade.alunos);
}, 0);

// Conversão explícita de texto para número.
const exemploNumero = Number("50");

// ==========================================
// 4. ELEMENTOS DO HTML
// ==========================================

const listaHTML = document.getElementById("lista-unidades");
const buscaHTML = document.getElementById("busca-unidade");
const resumoHTML = document.getElementById("resumo-unidades");
const botaoDetalhes = document.getElementById("botao-detalhes");
const painelDetalhes = document.getElementById("painel-detalhes");

// ==========================================
// 5. CRIAÇÃO DOS ELEMENTOS NA PÁGINA
// ==========================================

function mostrarUnidades(lista) {
  listaHTML.replaceChildren();

  lista.forEach(function (unidade) {
    const item = document.createElement("li");
    const titulo = document.createElement("h3");
    const alunos = document.createElement("p");
    const modalidade = document.createElement("p");
    const horario = document.createElement("p");
    const classificacao = document.createElement("p");
    const botao = document.createElement("button");

    item.classList.add("card-unidade");

    titulo.textContent = "Iron Box " + unidade.nome;
    alunos.textContent = "Alunos: " + unidade.alunos;
    modalidade.textContent =
      "Modalidade: " + formatarModalidade(unidade.modalidade);
    horario.textContent = "Horário: " + unidade.horario;
    classificacao.textContent =
      "Classificação: " + classificarUnidade(unidade.alunos);

    botao.type = "button";
    botao.classList.add("botao-unidade");
    botao.textContent = "Selecionar unidade";
    botao.setAttribute("aria-pressed", "false");
    botao.dataset.unidade = unidade.nome;

    item.append(
      titulo,
      alunos,
      modalidade,
      horario,
      classificacao,
      botao
    );

    listaHTML.appendChild(item);
  });
}

// ==========================================
// 6. ATUALIZAÇÃO DO RESUMO
// ==========================================

function atualizarResumo(lista) {
  const quantidade = contarUnidades(lista);

  const total = lista.reduce(function (acumulador, unidade) {
    return acumulador + Number(unidade.alunos);
  }, 0);

  const media = calcularMedia(total, quantidade);

  resumoHTML.textContent =
    "Unidades encontradas: " + quantidade +
    " | Total de alunos: " + total +
    " | Média de alunos por unidade: " + media.toFixed(1);
}

// ==========================================
// 7. PESQUISA E FILTRO
// ==========================================

buscaHTML.addEventListener("input", function () {
  const pesquisa = buscaHTML.value.toLowerCase().trim();

  const resultado = unidades.filter(function (unidade) {
    return (
      unidade.nome.toLowerCase().includes(pesquisa) ||
      unidade.modalidade.toLowerCase().includes(pesquisa)
    );
  });

  mostrarUnidades(resultado);
  atualizarResumo(resultado);
});

// ==========================================
// 8. BOTÃO DE DETALHES
// ==========================================

botaoDetalhes.addEventListener("click", function () {
  const expandido =
    botaoDetalhes.getAttribute("aria-expanded") === "true";

  botaoDetalhes.setAttribute("aria-expanded", String(!expandido));
  painelDetalhes.hidden = expandido;

  botaoDetalhes.textContent = expandido
    ? "Mostrar detalhes"
    : "Ocultar detalhes";
});

// ==========================================
// 9. DELEGAÇÃO DE EVENTOS
// ==========================================

// O evento funciona também para itens criados posteriormente.
listaHTML.addEventListener("click", function (evento) {
  const botao = evento.target.closest(".botao-unidade");

  if (!botao || !listaHTML.contains(botao)) {
    return;
  }

  const selecionado =
    botao.getAttribute("aria-pressed") === "true";

  botao.setAttribute("aria-pressed", String(!selecionado));

  botao.textContent = selecionado
    ? "Selecionar unidade"
    : "Unidade selecionada";

  const nome = botao.dataset.unidade;

  resumoHTML.textContent = selecionado
    ? "Você desmarcou a unidade " + nome + "."
    : "Você selecionou a unidade " + nome + ".";
});

// ==========================================
// 10. GRÁFICO DE ALUNOS COM CANVAS
// ==========================================

const canvas = document.getElementById("grafico-alunos");

if (canvas) {
  const ctx = canvas.getContext("2d");

  const unidadesGrafico = unidades.slice(0, 3);
  const cores = ["#3b82f6", "#1d4ed8", "#93c5fd"];

  const larguraBarra = 70;
  const espaco = 35;
  const baseY = 165;
  const escala = 0.45;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.font = "14px Arial";
  ctx.textAlign = "center";

  for (let i = 0; i < unidadesGrafico.length; i++) {
    const unidade = unidadesGrafico[i];
    const x = espaco + i * (larguraBarra + espaco);
    const altura = Number(unidade.alunos) * escala;

    ctx.fillStyle = cores[i];
    ctx.fillRect(
      x,
      baseY - altura,
      larguraBarra,
      altura
    );

    ctx.fillStyle = "#f5f5f5";
    ctx.fillText(
      unidade.alunos,
      x + larguraBarra / 2,
      baseY - altura - 8
    );

    ctx.fillStyle = "#a0a0a0";
    ctx.fillText(
      unidade.nome,
      x + larguraBarra / 2,
      baseY + 22
    );
  }
}

// ==========================================
// 11. INICIALIZAÇÃO
// ==========================================

mostrarUnidades(unidades);
atualizarResumo(unidades);

// ==========================================
// MENU HAMBÚRGUER
// ==========================================

const botaoMenu = document.querySelector(".menu-hamburguer");
const menuNavegacao = document.querySelector(".menu");

botaoMenu.addEventListener("click", function() {
    const aberto = botaoMenu.getAttribute("aria-expanded") === "true";

    botaoMenu.setAttribute("aria-expanded", String(!aberto));
    botaoMenu.setAttribute(
        "aria-label",
        aberto ? "Abrir menu" : "Fechar menu"
    );

    menuNavegacao.classList.toggle("menu-aberto", !aberto);
});

// Fecha o menu depois que uma opção é selecionada.
menuNavegacao.addEventListener("click", function(evento) {
    if (evento.target.closest("a")) {
        menuNavegacao.classList.remove("menu-aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    }
});

