'use strict';

const CHAVE = 'hub-estudos:v1';
const CHAVE_TEMA = 'hub-estudos:tema';
const INTERVALOS = [0, 1, 3, 7, 16, 35];
const NOVAS_POR_DIA = 10;
const PONTOS = { carta: 1, questao: 2, leitura: 5, pratica: 5, versao: 5, criacao: 10, cartao: 5, revisao: 5 };
const TIPOS = [
  { id: 'curso', titulo: 'Cursos', descricao: 'Trilhas livres para aprender um assunto do zero.' },
  { id: 'concurso', titulo: 'Concursos', descricao: 'Preparação para provas, com simulados no formato da banca.' },
];
const app = document.getElementById('app');
const cache = {};
let cronometro = null;
let aoRolar = null;
let aoSalvar = null;
let aoAbrir = null;

function estadoVazio() {
  return { nome: '', lidos: {}, rascunhos: {}, tentativas: [], cartas: {}, srs: {}, dias: {}, erros: {}, topicos: {}, inline: {}, praticas: {}, dominio: {}, inicioAula: {}, treinos: [], cartoes: {}, marcos: {}, completas: {}, cartasLivres: {}, desenhos: {}, mostrados: {}, combinado: '', meta: 30, ultima: null };
}

function carregarEstado() {
  const base = estadoVazio();
  try {
    return Object.assign(base, JSON.parse(localStorage.getItem(CHAVE)) || {});
  } catch (erro) {
    return base;
  }
}

const estado = carregarEstado();
let naoSalvou = false;

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
    naoSalvou = false;
  } catch (erro) {
    naoSalvou = true;
    console.warn('Não foi possível salvar o progresso.', erro);
  }
  avisarFalhaAoSalvar();
  atualizarSelo();
  conferirMarcos();
  if (aoSalvar) {
    aoSalvar();
  }
}

/** Sem espaço ou com o armazenamento bloqueado, a pessoa precisa saber antes de fechar a página. */
function avisarFalhaAoSalvar() {
  let aviso = document.getElementById('nao-salvou');
  if (!naoSalvou) {
    if (aviso) {
      aviso.remove();
    }
    return;
  }
  if (!aviso) {
    aviso = document.createElement('div');
    aviso.id = 'nao-salvou';
    aviso.setAttribute('role', 'alert');
    aviso.innerHTML = 'Este navegador não está salvando o seu progresso. Antes de fechar, <a href="#/progresso">baixe o backup em Evolução</a>.';
    document.body.prepend(aviso);
  }
}

function esc(texto) {
  const div = document.createElement('div');
  div.textContent = String(texto ?? '');
  return div.innerHTML.replace(/"/g, '&quot;');
}

async function buscar(caminho, tipo = 'json') {
  if (cache[caminho]) {
    return cache[caminho];
  }
  // confere com o servidor: depois de uma atualização, ninguém fica com o texto antigo
  const freio = new AbortController();
  const limite = setTimeout(() => freio.abort(), 20000);
  let resposta;
  try {
    resposta = await fetch(caminho, { cache: 'no-cache', signal: freio.signal });
  } catch (erro) {
    throw new Error('A internet falhou ou está lenta. Confira a conexão e tente de novo.');
  } finally {
    clearTimeout(limite);
  }
  if (!resposta.ok) {
    throw new Error(`Falha ao carregar ${caminho}`);
  }
  cache[caminho] = tipo === 'json' ? await resposta.json() : await resposta.text();
  return cache[caminho];
}

async function catalogo() {
  return buscar('content/catalogo.json');
}

async function trilhaPorId(id) {
  const trilha = (await catalogo()).trilhas.find((item) => item.id === id);
  if (!trilha) {
    throw new Error('Trilha não encontrada.');
  }
  return trilha;
}

/* ---------- Datas, pontos e sequência ---------- */

function dataLocal(data = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())}`;
}

function somarDias(iso, dias) {
  const [ano, mes, dia] = iso.split('-').map(Number);
  return dataLocal(new Date(ano, mes - 1, dia + dias));
}

function formatarData(iso) {
  const [ano, mes, dia] = iso.split('-').map(Number);
  return new Date(ano, mes - 1, dia).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
}

function diaDeHoje() {
  const hoje = dataLocal();
  if (!estado.dias[hoje]) {
    estado.dias[hoje] = { pontos: 0, cartas: 0, questoes: 0, leituras: 0, novas: {}, extras: {}, lidos: [] };
  }
  return estado.dias[hoje];
}

function registrar(tipo, quantidade = 1) {
  const dia = diaDeHoje();
  const campo = { carta: 'cartas', questao: 'questoes', leitura: 'leituras', pratica: 'praticas', versao: 'versoes', criacao: 'criacoes', cartao: 'cartoesCriados', revisao: 'revisoes' }[tipo];
  dia[campo] = (dia[campo] || 0) + quantidade;
  dia.pontos += PONTOS[tipo] * quantidade;
}

function pontosDoDia(iso) {
  return (estado.dias[iso] && estado.dias[iso].pontos) || 0;
}

/**
 * Dias estudados em sequência. Um exercício já vale o dia, e cada semana aceita uma folga:
 * a meta de pontos é separada, para um dia corrido não apagar o que a pessoa construiu.
 */
function sequencia() {
  const estudou = (iso) => pontosDoDia(iso) > 0;
  let dia = dataLocal();
  let total = 0;
  let desdeFolga = 7;
  if (!estudou(dia)) {
    dia = somarDias(dia, -1);
    // ontem foi a folga: a sequência continua na tela, esperando o exercício de hoje
    if (!estudou(dia) && estudou(somarDias(dia, -1))) {
      dia = somarDias(dia, -1);
      desdeFolga = 0;
    }
  }
  for (;;) {
    if (estudou(dia)) {
      total += 1;
      desdeFolga += 1;
    } else if (total && desdeFolga >= 6 && estudou(somarDias(dia, -1))) {
      desdeFolga = 0;
    } else {
      return total;
    }
    dia = somarDias(dia, -1);
  }
}

function iniciarAula(trilha, modulo) {
  const chave = `${trilha}/${modulo}`;
  estado.inicioAula[chave] = estado.inicioAula[chave] || dataLocal();
}

function registrarTopico(trilha, modulo, certo) {
  if (!modulo) {
    return;
  }
  estado.topicos[trilha] = estado.topicos[trilha] || {};
  const item = estado.topicos[trilha][modulo] || { certas: 0, total: 0 };
  item.total += 1;
  item.certas += certo ? 1 : 0;
  iniciarAula(trilha, modulo);
  const dia = diaDeHoje();
  dia.respondidas = (dia.respondidas || 0) + 1;
  dia.certas = (dia.certas || 0) + (certo ? 1 : 0);
  estado.topicos[trilha][modulo] = item;
}

function guardarErro(chave, dados) {
  const anterior = estado.erros[chave];
  estado.erros[chave] = { ...dados, vezes: ((anterior && anterior.vezes) || 0) + 1, data: dataLocal() };
}

function errosDaTrilha(id) {
  return Object.values(estado.erros).filter((e) => e.trilha === id).length;
}

function atualizarSelo() {
  const selo = document.getElementById('selo-revisar');
  if (selo) {
    const total = Object.keys(estado.erros).length;
    selo.textContent = total ? String(total) : '';
    selo.hidden = !total;
  }
}

/* ---------- Repetição espaçada ---------- */

function srsTrilha(id) {
  if (!estado.srs[id]) {
    estado.srs[id] = {};
    (estado.cartas[id] || []).forEach((frente) => { estado.srs[id][frente] = { caixa: 2, proxima: dataLocal() }; });
  }
  return estado.srs[id];
}

/** Os cartões que a pessoa criou vêm antes dos do curso: são os que ela mais quer lembrar. */
async function cartoesDaTrilha(t) {
  const meus = (estado.cartoes[t.id] || []).map((c) => ({ ...c, meu: true }));
  return [...meus, ...await buscar(`content/${t.id}/${t.flashcards}`)];
}

/** O que está sendo escrito sobrevive quando o cartão da tela é virado. */
let rascunhoCartao = { aberto: false, frente: '', verso: '' };

function montarNovoCartao(id, todas, aoCriar) {
  const alvo = document.getElementById('novo-cartao');
  alvo.innerHTML = `<details class="novo-cartao"${rascunhoCartao.aberto ? ' open' : ''}><summary>Criar um cartão meu</summary><form>
      <label class="campo"><b>Pergunta</b><textarea rows="2" id="cartao-frente" maxlength="200" placeholder="O que você quer lembrar daqui a um mês?">${esc(rascunhoCartao.frente)}</textarea></label>
      <label class="campo"><b>Resposta, com as suas palavras</b><textarea rows="2" id="cartao-verso" maxlength="300" placeholder="Curta: uma ou duas frases">${esc(rascunhoCartao.verso)}</textarea></label>
      <p class="ruim" id="cartao-falta" role="status"></p><div class="acoes"><button class="principal">Guardar cartão</button></div></form></details>`;
  const lembrar = () => {
    rascunhoCartao = { aberto: alvo.querySelector('details').open, frente: document.getElementById('cartao-frente').value, verso: document.getElementById('cartao-verso').value };
  };
  alvo.querySelector('details').ontoggle = lembrar;
  alvo.querySelector('form').oninput = lembrar;
  alvo.querySelector('form').onsubmit = (evento) => {
    evento.preventDefault();
    const frente = document.getElementById('cartao-frente').value.trim();
    const verso = document.getElementById('cartao-verso').value.trim();
    const falta = !frente || !verso ? 'Preencha a pergunta e a resposta.' : todas.some((c) => c.frente === frente) ? 'Já existe um cartão com essa pergunta.' : '';
    document.getElementById('cartao-falta').textContent = falta;
    if (falta) {
      return;
    }
    estado.cartoes[id] = [...(estado.cartoes[id] || []), { frente, verso }];
    registrar('cartao');
    salvar();
    rascunhoCartao = { aberto: false, frente: '', verso: '' };
    aoCriar({ frente, verso, meu: true });
  };
}

function filaDeHoje(id, todas) {
  const srs = srsTrilha(id);
  const hoje = dataLocal();
  const dia = diaDeHoje();
  const devidas = todas.filter((c) => srs[c.frente] && srs[c.frente].proxima <= hoje);
  // cartão do curso só entra depois que a pessoa terminou a aula dele: antes disso não há o que lembrar
  const visto = (c) => c.meu || !c.modulo || estado.cartasLivres[id] || estado.lidos[`${id}/${c.modulo}`] || estado.completas[`${id}/${c.modulo}`];
  const semVer = todas.filter((c) => !srs[c.frente]);
  const ineditas = semVer.filter(visto);
  const liberadas = NOVAS_POR_DIA + (dia.extras[id] || 0) - (dia.novas[id] || 0);
  // o limite diário vale para os cartões do curso, não para os que a pessoa criou
  const novas = [...ineditas.filter((c) => c.meu), ...ineditas.filter((c) => !c.meu).slice(0, Math.max(0, liberadas))];
  return { devidas, novas, ineditas: ineditas.length, guardadas: semVer.length - ineditas.length };
}

function proximoIntervalo(caixaAtual, nota) {
  if (nota === 'errei') {
    return { caixa: 1, dias: 1 };
  }
  if (nota === 'dificil') {
    const caixa = Math.max(1, caixaAtual);
    return { caixa, dias: Math.max(1, Math.round(INTERVALOS[caixa] / 2)) };
  }
  const caixa = Math.min(INTERVALOS.length - 1, caixaAtual + (caixaAtual === 0 ? 2 : 1));
  return { caixa, dias: INTERVALOS[caixa] };
}

function avaliarCarta(id, frente, nota) {
  const srs = srsTrilha(id);
  const dia = diaDeHoje();
  // cartão feito pela própria pessoa não gasta o limite de novos do curso
  if (!srs[frente] && !(estado.cartoes[id] || []).some((c) => c.frente === frente)) {
    dia.novas[id] = (dia.novas[id] || 0) + 1;
  }
  const r = proximoIntervalo(srs[frente] ? srs[frente].caixa : 0, nota);
  srs[frente] = { caixa: r.caixa, proxima: somarDias(dataLocal(), r.dias) };
  registrar('carta');
  salvar();
}

function estatisticasCartas(id, todas) {
  const srs = srsTrilha(id);
  const dominadas = todas.filter((c) => srs[c.frente] && srs[c.frente].caixa >= 3).length;
  const vistas = todas.filter((c) => srs[c.frente]).length;
  return { novas: todas.length - vistas, aprendendo: vistas - dominadas, dominadas };
}

function textoDias(dias) {
  return dias === 1 ? 'amanhã' : `${dias} dias`;
}

/* ---------- Utilitários de tela ---------- */

function progressoTrilha(t) {
  const total = t.materiais.length;
  const lidos = t.materiais.filter((m) => estado.lidos[`${t.id}/${m.id}`]).length;
  return { total, lidos, pct: total ? Math.round((lidos / total) * 100) : 0 };
}

function trilhaIniciada(t) {
  return progressoTrilha(t).lidos > 0 || (estado.cartoes[t.id] || []).length > 0 || Object.keys(estado.srs[t.id] || {}).length > 0 || [...Object.keys(estado.inicioAula), ...Object.keys(estado.praticas), ...Object.keys(estado.desenhos)].some((x) => x.startsWith(`${t.id}/`)) || estado.tentativas.some((x) => x.trilha === t.id);
}

function melhorNota(trilhaId, avaliacaoId) {
  const notas = estado.tentativas.filter((x) => x.trilha === trilhaId && (!avaliacaoId || x.avaliacao === avaliacaoId));
  if (!notas.length) {
    return null;
  }
  return notas.reduce((melhor, x) => (x.total > melhor.total ? x : melhor));
}

function barra(pct) {
  return `<div class="barra-prog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>`;
}

function numeroModulo(titulo) {
  const m = titulo.match(/^Módulo (\d+)/);
  return m ? m[1] : titulo.charAt(0);
}

function subtituloModulo(titulo) {
  return titulo.replace(/^Módulo \d+ — /, '');
}

function renderizarFormulas(raiz) {
  raiz.querySelectorAll('code.language-latex').forEach((codigo) => {
    const caixa = document.createElement('div');
    caixa.className = 'formula';
    if (window.katex) {
      window.katex.render(codigo.textContent, caixa, { displayMode: true, throwOnError: false });
    } else {
      caixa.textContent = codigo.textContent;
    }
    codigo.closest('pre').replaceWith(caixa);
  });
}

function emMarkdown(texto) {
  return window.marked ? window.marked.parse(texto) : `<pre>${esc(texto)}</pre>`;
}

function marcarNav(nome) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    if (a.dataset.nav === nome) {
      a.setAttribute('aria-current', 'page');
    } else {
      a.removeAttribute('aria-current');
    }
  });
}

function proximoModulo(t, indice) {
  const comecou = t.materiais.some((m) => m.id.startsWith('modulo') && estado.lidos[`${t.id}/${m.id}`]);
  const primeiro = t.materiais.findIndex((m) => m.id.startsWith('modulo'));
  // quem já concluiu um módulo não é mandado de volta para a abertura do curso
  const modulos = t.materiais.filter((m, k) => m.id.startsWith('modulo') || (!(comecou && k < primeiro) && (indice[m.id].praticas.length || m.id === 'comece-aqui')));
  // quem parou no meio de uma aula continua nela
  const aberta = (estado.ultima || {}).trilha === t.id && modulos.find((m) => m.id === estado.ultima.material);
  if (aberta && !estado.lidos[`${t.id}/${aberta.id}`] && situacaoAula(t, aberta, indice).feitos) {
    return aberta;
  }
  const pelaMetade = modulos.find((m) => !estado.lidos[`${t.id}/${m.id}`] && situacaoAula(t, m, indice).feitos);
  if (pelaMetade) {
    return pelaMetade;
  }
  // quem já concluiu uma aula antes dos exercícios existirem não volta para ela à força
  return modulos.find((m) => !estado.lidos[`${t.id}/${m.id}`]) || modulos.find((m) => situacaoAula(t, m, indice).nivel < 2 && situacaoAula(t, m, indice).total) || null;
}

/* ---------- Questão de múltipla escolha com resposta na hora ---------- */

function lerQuestao(texto) {
  const q = { enunciado: '', alternativas: {}, resposta: '', explicacao: '' };
  const enunciado = [];
  texto.trim().split('\n').forEach((linha) => {
    const alt = linha.match(/^(\*?)([A-E])\)\s*(.*)$/);
    if (alt) {
      q.alternativas[alt[2]] = alt[3];
      if (alt[1]) {
        q.resposta = alt[2];
      }
    } else if (linha.startsWith('>')) {
      q.explicacao += `${linha.slice(1).trim()} `;
    } else if (!Object.keys(q.alternativas).length) {
      enunciado.push(linha.trim());
    }
  });
  q.enunciado = enunciado.join(' ');
  q.explicacao = q.explicacao.trim();
  return q;
}

/**
 * Desenha uma questão que corrige no clique. `aoResponder(letra, certo)` grava o efeito.
 */
function questaoInterativa(caixa, q, { rotulo, marcada, aoResponder, aoRefazer, extra = '' }) {
  const desenhar = (letraMarcada) => {
    const alternativas = Object.entries(q.alternativas).map(([letra, texto]) => {
      const classe = letraMarcada ? (letra === q.resposta ? 'certa' : letra === letraMarcada ? 'errada' : '') : '';
      return `<button type="button" data-letra="${letra}" class="${classe}" ${letraMarcada ? 'disabled' : ''}><b>${letra}</b><span>${esc(texto)}</span></button>`;
    }).join('');
    const certo = letraMarcada === q.resposta;
    caixa.innerHTML = `<span class="etiqueta">${esc(rotulo)}</span>${extra}
      <p class="enunciado">${esc(q.enunciado)}</p>
      <div class="alts-inline">${alternativas}</div>
      ${letraMarcada ? `<p class="expl ${certo ? 'ok' : 'ruim'}" tabindex="-1"><strong>${certo ? 'Acertou.' : `Resposta ${esc(q.resposta)}.`}</strong> <span>${esc(q.explicacao)}</span></p>` : ''}
      ${letraMarcada && aoRefazer ? '<button type="button" class="link" data-refazer>Tentar de novo</button>' : ''}`;
    caixa.querySelectorAll('[data-letra]').forEach((botao) => {
      botao.onclick = () => {
        aoResponder(botao.dataset.letra, botao.dataset.letra === q.resposta);
        desenhar(botao.dataset.letra);
        // o botão clicado sumiu: leva o foco à explicação, para o leitor de tela anunciar
        if (document.activeElement === document.body) {
          caixa.querySelector('.expl').focus({ preventScroll: true });
        }
      };
    });
    const refazer = caixa.querySelector('[data-refazer]');
    if (refazer) {
      refazer.onclick = () => { aoRefazer(); desenhar(''); focar(caixa); };
    }
  };
  desenhar(marcada || '');
}

function renderizarQuestoes(raiz, t, m) {
  raiz.querySelectorAll('code.language-questao').forEach((codigo, k) => {
    const q = lerQuestao(codigo.textContent);
    const chave = `${t.id}/${m.id}/${k + 1}`;
    const caixa = document.createElement('div');
    caixa.className = 'questao-inline';
    questaoInterativa(caixa, q, {
      rotulo: 'Teste rápido',
      marcada: estado.inline[chave],
      aoResponder: (letra, certo) => {
        estado.inline[chave] = letra;
        registrar('questao');
        registrarTopico(t.id, m.id, certo);
        if (certo) {
          delete estado.erros[`inline/${chave}`];
        } else {
          guardarErro(`inline/${chave}`, { trilha: t.id, modulo: m.id, origem: m.titulo, ...q });
        }
        salvar();
      },
      aoRefazer: () => {},
    });
    codigo.closest('pre').replaceWith(caixa);
  });
}

/* ---------- Início ---------- */

/** O próximo passo concreto da trilha: aula, treino e cartões, nessa ordem. */
async function tarefasDaTrilha(t) {
  const tarefas = [];
  const cor = `cor-${esc(t.cor)}`;
  const indice = await indiceTrilha(t);
  const prox = proximoModulo(t, indice);
  if (prox) {
    const s = situacaoAula(t, prox, indice);
    const legenda = s.total && !s.faltam ? 'Exercícios feitos. Falta só concluir a aula' : s.feitos ? `Continue de onde parou · ${s.faltam} ${s.faltam === 1 ? 'exercício' : 'exercícios'}` : `Próxima aula${s.total ? ` · ${s.total} ${s.total === 1 ? 'exercício' : 'exercícios'}` : ''}`;
    tarefas.push(`<a class="tarefa ${cor}" href="#/trilha/${esc(t.id)}/ler/${esc(prox.id)}${s.feitos && s.faltam ? '/continuar' : ''}"><b>${esc(numeroModulo(prox.titulo))}</b><span>${esc(subtituloModulo(prox.titulo))}<small>${legenda}</small></span></a>`);
  }
  // terminou as aulas: o próximo passo é a avaliação
  if (!prox) {
    const prova = t.avaliacoes.find((a) => !estado.tentativas.some((r) => r.trilha === t.id && r.avaliacao === a.id));
    if (prova) {
      tarefas.push(`<a class="tarefa ${cor}" href="#/trilha/${esc(t.id)}/avaliacao/${esc(prova.id)}"><b>★</b><span>${esc(prova.titulo)}<small>Você terminou as aulas. Veja o que você já aprendeu</small></span></a>`);
    }
  }
  if ((await itensDeTreino(t)).length >= MINIMO_DO_TREINO) {
    tarefas.push(`<a class="tarefa ${cor}" href="#/trilha/${esc(t.id)}/treino"><b>5'</b><span>Treino rápido, com o que você já viu<small>${esc(t.titulo)}</small></span></a>`);
  }
  const velha = criacaoParaMelhorar(t.id, indice);
  if (velha) {
    tarefas.push(`<a class="tarefa ${cor}" href="#/trilha/${esc(t.id)}/ler/${esc(velha.modulo)}/${esc(velha.chave.split('/')[2])}"><b>+1</b><span>Melhore uma criação sua<small>${esc(velha.titulo)} · ${velha.faltam} ${velha.faltam === 1 ? 'ponto' : 'pontos'} para conferir</small></span></a>`);
  }
  const rabisco = desenhoParaRefazer(t);
  if (rabisco) {
    tarefas.push(`<a class="tarefa ${cor}" href="#/trilha/${esc(t.id)}/ler/${esc(rabisco.m.id)}/desenho-${Number(rabisco.k)}"><b>✎</b><span>Desenhe de novo, sem olhar<small>${esc(subtituloModulo(rabisco.m.titulo))}</small></span></a>`);
  }
  if (t.flashcards) {
    const fila = filaDeHoje(t.id, await cartoesDaTrilha(t));
    const total = fila.devidas.length + fila.novas.length;
    if (total) {
      tarefas.push(`<a class="tarefa ${cor}" href="#/trilha/${esc(t.id)}/flashcards"><b>${total}</b><span>Cartões para hoje<small>${esc(t.titulo)}</small></span></a>`);
    }
  }
  // curso sem avaliação termina mostrando o projeto; sai da lista quando a pessoa copia, baixa ou imprime
  const projeto = (t.projetos || [])[0];
  if (!prox && projeto && !t.avaliacoes.length && !estado.mostrados[`${t.id}/${projeto.id}`]) {
    tarefas.push(`<a class="tarefa ${cor}" href="#/trilha/${esc(t.id)}/projeto/${esc(projeto.id)}"><b>★</b><span>Mostre o seu projeto a alguém<small>${esc(projeto.titulo)}</small></span></a>`);
  }
  return tarefas;
}

/** Quem ainda não fez nada vê só por onde começar. Metas e missões aparecem depois do primeiro exercício. */
function jaPraticou() {
  return Object.keys(estado.dias).some(pontosDoDia) || estado.tentativas.length > 0;
}

function comoFuncionaHtml() {
  const passos = [['1', 'Leia um pouco', 'Uma ideia por vez, com desenho.'], ['2', 'Faça na hora', 'Você cria algo seu dentro da aula.'], ['3', 'Veja que melhorou', 'O site guarda o que você criou e o que já sabe.']];
  return `<ol class="como-funciona">${passos.map(([n, titulo, texto]) => `<li><i aria-hidden="true">${n}</i><span><b>${titulo}</b><small>${texto}</small></span></li>`).join('')}</ol>`;
}

async function painelHoje(cat) {
  const hoje = dataLocal();
  const pontos = pontosDoDia(hoje);
  const pct = Math.min(100, Math.round((pontos / estado.meta) * 100));
  const seq = sequencia();
  const semana = [];
  for (let k = 6; k >= 0; k -= 1) {
    const dia = somarDias(hoje, -k);
    const [ano, mes, d] = dia.split('-').map(Number);
    const letra = new Date(ano, mes - 1, d).toLocaleDateString('pt-BR', { weekday: 'narrow' });
    const altura = Math.min(100, Math.round((pontosDoDia(dia) / estado.meta) * 100));
    semana.push(`<div class="dia ${altura >= 100 ? 'cheio' : ''} ${k === 0 ? 'hoje' : ''}" title="${esc(formatarData(dia))}: ${pontosDoDia(dia)} pontos"><i style="height:${Math.max(altura, 4)}%"></i><small>${esc(letra.toUpperCase())}</small></div>`);
  }
  const tarefas = [];
  const iniciadas = cat.trilhas.filter((t) => t.status === 'ativa' && trilhaIniciada(t));
  // a trilha aberta por último vem primeiro; as outras mostram só o próximo passo
  const atual = (estado.ultima || {}).trilha;
  iniciadas.sort((a, b) => (b.id === atual) - (a.id === atual));
  const errosHtml = [];
  const erros = Object.keys(estado.erros).length;
  if (erros) {
    errosHtml.push(`<a class="tarefa erros" href="#/revisar"><b>${erros}</b><span>Questões no caderno de erros<small>Refaça até acertar</small></span></a>`);
  }
  for (const [k, t] of iniciadas.entries()) {
    tarefas.push(...(await tarefasDaTrilha(t)).slice(0, k ? 1 : 5), ...(k ? [] : errosHtml));
  }
  const primeira = cat.trilhas.find((t) => t.id === 'analista-reforma') || cat.trilhas.find((t) => t.status === 'ativa');
  const aberta = cat.trilhas.find((t) => t.id === atual && t.status === 'ativa');
  const parou = aberta && aberta.materiais.find((m) => m.id === estado.ultima.material);
  const vazio = parou ? `<p>Você abriu <strong>${esc(parou.titulo)}</strong>. Faça o primeiro exercício e a sua evolução começa a aparecer aqui.</p>
    <p><a class="botao principal" href="#/trilha/${esc(aberta.id)}/ler/${esc(parou.id)}">Continuar de onde parou</a></p>` : `<p><strong>Primeira vez aqui?</strong> Comece pela primeira aula de <b>${esc(primeira.titulo)}</b>. Leva uns 10 minutos, e você já sai com uma criação sua.</p>${comoFuncionaHtml()}
    <p><a class="botao principal" href="#/trilha/${esc(primeira.id)}/ler/${esc(primeira.materiais[0].id)}">Começar agora</a></p>
    <p class="aviso">Prefere outro assunto? Os cursos estão logo abaixo. Não precisa de cadastro: tudo fica salvo neste navegador.</p>`;
  const ultimoDia = Object.keys(estado.dias).filter((d) => d < hoje && pontosDoDia(d)).sort().pop();
  const voltando = !pontos && ultimoDia && ultimoDia < somarDias(hoje, -1);
  if (voltando) {
    // depois de uma pausa, o treino curto é o recomeço mais fácil
    const treino = tarefas.findIndex((x) => x.includes('/treino"'));
    if (treino > 0) {
      tarefas.unshift(...tarefas.splice(treino, 1));
    }
  }
  const estudados = Object.keys(estado.dias).filter(pontosDoDia).length;
  const volta = !voltando ? '' : `<p class="volta">${seq ? `Sua folga guardou ${seq === 1 ? 'o seu dia' : `os seus ${seq} dias`}. Continue hoje.` : `Que bom ver você de novo. Você já estudou ${estudados} ${estudados === 1 ? 'dia' : 'dias'}, e tudo continua aqui.`}</p>`;
  const ultimaCriacao = pontos ? null : criacoes().sort((a, b) => (a.ultima.data < b.ultima.data ? 1 : -1))[0];
  const trecho = ultimaCriacao ? ultimaCriacao.ultima.campos[0].valor.replace(/\s+/g, ' ') : '';
  const lembranca = !ultimaCriacao ? '' : `<p class="lembranca"><small>Da última vez, você escreveu</small>“${esc(trecho.length > 110 ? `${trecho.slice(0, 110).replace(/\s\S*$/, '')}…` : trecho)}” <a href="#/trilha/${esc(ultimaCriacao.trilha)}/ler/${esc(ultimaCriacao.chave.split('/').slice(1).join('/'))}">Rever</a></p>`;
  if (!jaPraticou() && !tarefas.length) {
    return `<section class="painel so-comecar"><div class="painel-tarefas"><h2>O que fazer agora</h2>${vazio}</div></section>`;
  }
  return `<section class="painel">
      <div class="painel-meta">
        <div class="anel" style="--pct:${pct}"><div><b>${pontos}</b><small>de ${estado.meta}</small></div></div>
        <div class="painel-texto">
          <h2>Hoje</h2>
          <p>${pct >= 100 ? 'Meta do dia cumprida. Tudo o que vier agora é bônus.' : estado.meta - pontos === 1 ? 'Falta 1 ponto para a meta.' : `Faltam ${Math.max(0, estado.meta - pontos)} pontos para a meta.`}</p>
          <p class="sequencia">${seq ? `🔥 ${seq} ${seq === 1 ? 'dia seguido' : 'dias seguidos'}` : 'Faça um exercício e comece uma sequência'}</p>
          <p class="aviso folga">Um exercício já conta o dia. Uma folga por semana não quebra a sequência.</p>
          <label class="aviso" for="meta">Meta diária
            <select id="meta">${[[15, 'leve'], [30, 'normal'], [60, 'intensa']].map(([v, n]) => `<option value="${v}" ${estado.meta === v ? 'selected' : ''}>${v} pontos · ${n}</option>`).join('')}</select>
          </label>
        </div>
        <div class="semana" aria-label="Pontos dos últimos 7 dias">${semana.join('')}</div>
        ${missoesHtml()}
      </div>
      <div class="painel-tarefas">
        <h2>O que fazer agora</h2>
        ${volta}${lembranca}
        ${tarefas.length ? `<div class="tarefas primeira">${tarefas[0]}</div>${tarefas.length > 1 ? `<details class="mais-tarefas"><summary>Prefiro outra coisa (${tarefas.length - 1})</summary><div class="tarefas">${tarefas.slice(1).join('')}</div></details>` : ''}` : vazio}
        <p class="aviso pontos-legenda">Fazer vale mais que ler: criação ${PONTOS.criacao} pontos, exercício ${PONTOS.pratica}, leitura ${PONTOS.leitura}, pergunta ${PONTOS.questao}, cartão ${PONTOS.carta}.</p>
        ${await resumoEvolucao(cat)}
      </div>
    </section>`;
}

async function telaInicio() {
  marcarNav('inicio');
  const cat = await catalogo();
  const cartao = (t) => {
    const p = progressoTrilha(t);
    const nota = melhorNota(t.id);
    const ativa = t.status === 'ativa';
    const corpo = `<span class="etiqueta">${esc(ativa ? t.area : 'Em construção')}</span>
      <h3>${esc(t.titulo)}</h3><p>${esc(t.descricao)}</p>
      ${ativa ? `<small class="aviso">${esc(t.resumo || '')}</small>${p.lidos || nota || trilhaIniciada(t) ? `${barra(p.pct)}<div class="meta"><span>${p.lidos} de ${p.total} lidos</span><span>${nota ? `Melhor nota: ${esc(nota.total)}/${esc(nota.de)}` : `${p.pct}%`}</span></div>` : ''}` : ''}`;
    return ativa
      ? `<a class="trilha-cartao cor-${esc(t.cor || 'azul')}" href="#/trilha/${esc(t.id)}">${corpo}</a>`
      : `<div class="trilha-cartao cor-${esc(t.cor || 'cinza')}" aria-disabled="true">${corpo}</div>`;
  };
  const secoes = TIPOS.map((tipo) => {
    const trilhas = cat.trilhas.filter((t) => (t.tipo || 'curso') === tipo.id);
    return trilhas.length ? `<section class="secao-tipo" id="${tipo.id}">
        <div class="secao-cabecalho"><h2>${esc(tipo.titulo)}</h2><p class="aviso">${esc(tipo.descricao)}</p></div>
        <div class="grade">${trilhas.map(cartao).join('')}</div></section>` : '';
  }).join('');
  app.innerHTML = `<section class="heroi">
      <h1>${estado.nome ? `Olá, ${esc(estado.nome.split(' ')[0])}` : 'Hub de Estudos'}</h1>
      <p class="sub">Leia pouco, faça na hora e guarde o que você criar. O site mostra o que você já sabe fazer e o que vale rever.</p>
    </section>
    ${await painelHoje(cat)}
    ${jaPraticou() ? `<label class="combinado" for="combinado"><span>Meu combinado de estudo</span><input type="text" id="combinado" maxlength="120" placeholder="Ex.: depois do café, às 7h30, na mesa da sala, eu faço uma aula" value="${esc(estado.combinado).replace(/"/g, '&quot;')}"></label>
    <details class="lembrete"><summary>Quero um lembrete todo dia</summary><p class="aviso">Escolha a hora, baixe o arquivo e abra: ele cria um aviso diário no seu calendário. Para parar, apague o evento lá.</p>
      <div class="acoes"><label>Hora <input type="time" id="hora-lembrete" value="07:30"></label><button id="baixar-lembrete">Baixar lembrete</button></div></details>
    ${document.querySelector('link[rel=manifest]') && !window.matchMedia('(display-mode: standalone)').matches ? `<details class="lembrete" id="instalar"><summary>Quero o ícone no meu celular</summary>
      <p>O hub abre como um aplicativo. As aulas que você já abriu funcionam até sem internet.</p>
      <ul><li><b>Android (Chrome):</b> menu ⋮, depois "Adicionar à tela inicial".</li><li><b>iPhone (Safari):</b> botão Compartilhar, depois "Adicionar à Tela de Início".</li></ul>
      <p class="aviso">No iPhone, o ícone pode começar com o progresso zerado. Se você já estudou aqui, baixe o backup em Evolução e restaure lá.</p>
      <div class="acoes" id="instalar-agora"></div></details>` : ''}` : ''}
    <nav class="abas" aria-label="Tipos de trilha">${TIPOS.map((tipo) => `<a href="#/" data-ancora="${tipo.id}">${esc(tipo.titulo)}</a>`).join('')}</nav>
    ${secoes}`;
  const aoExistir = (alvo, evento, acao) => { const x = document.getElementById(alvo); if (x) { x[evento] = acao; } };
  aoExistir('baixar-lembrete', 'onclick', () => {
    const hora = document.getElementById('hora-lembrete').value;
    if (hora) {
      baixarArquivo('lembrete-de-estudo.ics', lembreteDiario(hora, estado.combinado), 'text/calendar');
    }
  });
  const instalar = document.getElementById('instalar');
  if (instalar) {
    instalar.ontoggle = () => {
      const alvo = document.getElementById('instalar-agora');
      alvo.innerHTML = pedidoDeInstalar ? '<button class="principal">Instalar agora</button>' : '';
      if (pedidoDeInstalar) {
        alvo.querySelector('button').onclick = () => {
          pedidoDeInstalar.prompt();
          pedidoDeInstalar = null;
          alvo.innerHTML = '';
        };
      }
    };
  }
  aoExistir('combinado', 'oninput', (evento) => { estado.combinado = evento.target.value; salvar(); });
  aoExistir('meta', 'onchange', (evento) => {
    estado.meta = Number(evento.target.value);
    salvar();
    telaInicio();
  });
  app.querySelectorAll('[data-ancora]').forEach((link) => {
    link.onclick = (evento) => {
      evento.preventDefault();
      document.getElementById(link.dataset.ancora).scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  });
}

/* ---------- Trilha ---------- */

function desempenhoHtml(t) {
  const dados = estado.topicos[t.id];
  if (!dados) {
    return '';
  }
  const linhas = Object.entries(dados)
    .map(([modulo, x]) => ({ m: t.materiais.find((item) => item.id === modulo), ...x, pct: Math.round((x.certas / x.total) * 100) }))
    .filter((r) => r.m)
    .sort((a, b) => a.pct - b.pct);
  if (!linhas.length) {
    return '';
  }
  return `<h2>Desempenho por tópico</h2>
    <p class="aviso">Junta simulados, exercícios das aulas e treinos. Os tópicos mais fracos aparecem primeiro.</p>
    <div class="topicos">${linhas.map((r) => `<a class="topico ${r.pct < 50 ? 'fraco' : r.pct < 70 ? 'medio' : 'forte'}" href="#/trilha/${esc(t.id)}/ler/${esc(r.m.id)}">
      <span>${esc(subtituloModulo(r.m.titulo))}</span>${barra(r.pct)}<small>${esc(r.certas)} de ${esc(r.total)} · ${r.pct}%${r.pct < 50 ? ' · revise este' : ''}</small></a>`).join('')}</div>`;
}

async function telaTrilha(id) {
  marcarNav('inicio');
  const t = await trilhaPorId(id);
  const p = progressoTrilha(t);
  const indice = await indiceTrilha(t);
  const apoio = t.materiais.filter((m) => !m.id.startsWith('modulo'));
  const modulos = t.materiais.filter((m) => m.id.startsWith('modulo'));
  const proximo = proximoModulo(t, indice);
  const exercicios = t.materiais.map((m) => situacaoAula(t, m, indice)).reduce((s, x) => ({ feitos: s.feitos + x.feitos, total: s.total + x.total }), { feitos: 0, total: 0 });
  const acoes = [];
  if (proximo) {
    acoes.push(`<a class="acao" href="#/trilha/${esc(id)}/ler/${esc(proximo.id)}"><strong>${p.lidos ? 'Continuar estudando' : 'Começar'}</strong><span>${esc(proximo.titulo)}</span></a>`);
  }
  const paraTreinar = (await itensDeTreino(t)).length;
  if (paraTreinar >= MINIMO_DO_TREINO) {
    acoes.push(`<a class="acao" href="#/trilha/${esc(id)}/treino"><strong>Treino de 5 minutos</strong><span>${paraTreinar} exercícios do que você já estudou</span></a>`);
  }
  const nCriacoes = criacoes(id).length;
  if (nCriacoes) {
    acoes.push(`<a class="acao" href="#/criacoes"><strong>Minhas criações · ${nCriacoes}</strong><span>Reveja, melhore ou copie</span></a>`);
  }
  if (t.flashcards) {
    const todas = await cartoesDaTrilha(t);
    const fila = filaDeHoje(id, todas);
    const total = fila.devidas.length + fila.novas.length;
    const est = estatisticasCartas(id, todas);
    acoes.push(`<a class="acao" href="#/trilha/${esc(id)}/flashcards"><strong>Flashcards${total ? ` · ${total} para hoje` : ''}</strong><span>${est.dominadas} de ${todas.length} dominados${total ? '' : fila.guardadas ? ' · chegam conforme você faz as aulas' : ' · nada para revisar hoje'}</span></a>`);
  }
  t.avaliacoes.forEach((a) => {
    const nota = melhorNota(id, a.id);
    const andamento = estado.rascunhos[`${id}/${a.id}`];
    acoes.push(`<a class="acao" href="#/trilha/${esc(id)}/avaliacao/${esc(a.id)}"><strong>${esc(a.titulo)}</strong>
      <span>${andamento ? 'Tentativa em andamento' : nota ? `Melhor nota: ${esc(nota.total)} de ${esc(nota.de)}` : 'Ainda não feito'}</span></a>`);
  });
  const erros = errosDaTrilha(id);
  if (erros) {
    acoes.push(`<a class="acao" href="#/revisar/${esc(id)}"><strong>Caderno de erros · ${erros}</strong><span>Refaça as questões que você errou</span></a>`);
  }
  const lido = (m) => estado.lidos[`${id}/${m.id}`];
  app.innerHTML = `<a class="voltar" href="#/">← Todas as trilhas</a>
    <section class="cabecalho-trilha cor-${esc(t.cor || 'azul')}">
      <span class="etiqueta">${esc(t.area || '')}</span>
      <h1>${esc(t.titulo)}</h1><p class="sub">${esc(t.descricao)}</p>
      ${t.status === 'ativa' ? `${barra(p.pct)}<div class="meta"><span>${p.lidos} de ${p.total} materiais lidos</span><span>${exercicios.total ? `${exercicios.feitos} de ${exercicios.total} exercícios` : `${p.pct}%`}</span></div>` : '<p class="aviso">Esta trilha ainda não tem conteúdo.</p>'}
    </section>
    ${acoes.length ? `<div class="acoes-rapidas cor-${esc(t.cor || 'azul')}">${acoes.join('')}</div>` : ''}
    ${projetosHtml(t)}
    ${jaPraticou() ? missoesHtml() : ''}
    ${modulos.length ? `<h2>Módulos</h2><p class="aviso legenda-nivel">Três marcas por aula: começou, praticou tudo e domina (lembrou no treino em três dias diferentes).</p><div class="modulos cor-${esc(t.cor || 'azul')}">${modulos.map((m) => { const st = situacaoAula(t, m, indice); return `<a class="modulo ${st.nivel >= 2 ? 'lido' : ''}" href="#/trilha/${esc(id)}/ler/${esc(m.id)}">
      <span class="num">${st.nivel >= 2 ? '✓' : esc(numeroModulo(m.titulo))}</span><span>${esc(subtituloModulo(m.titulo))}${seloNivel(st)}${st.feitos && st.faltam ? `<small>${st.feitos} de ${st.total} ${st.total === 1 ? 'exercício' : 'exercícios'}</small>` : ''}</span></a>`; }).join('')}</div>` : ''}
    ${apoio.length ? `<h2>Apoio</h2><div class="modulos cor-${esc(t.cor || 'azul')}">${apoio.map((m) => `<a class="modulo ${lido(m) ? 'lido' : ''}" href="#/trilha/${esc(id)}/ler/${esc(m.id)}">
      <span class="num">${lido(m) ? '✓' : '•'}</span><span>${esc(m.titulo)}</span></a>`).join('')}</div>` : ''}
    <div class="cor-${esc(t.cor || 'azul')}">${desempenhoHtml(t)}</div>`;
}

/* ---------- Leitura ---------- */

/** No celular, o desenho largo desliza para o lado. O botão mostra inteiro, deitado se a tela estiver em pé. */
function prepararDesenhos(artigo) {
  artigo.querySelectorAll('.desenho:not(.compacto) > svg').forEach((svg) => {
    const trilho = document.createElement('div');
    trilho.className = 'desenho-trilho';
    svg.replaceWith(trilho);
    trilho.append(svg);
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'ver-desenho';
    botao.textContent = 'Ver o desenho inteiro';
    botao.onclick = () => abrirDesenho(svg);
    trilho.after(botao);
  });
}

function abrirDesenho(svg) {
  const tela = document.createElement('dialog');
  tela.className = 'tela-desenho';
  tela.setAttribute('aria-label', 'Desenho inteiro');
  tela.innerHTML = '<p><span></span><button type="button">Fechar</button></p><div></div>';
  const area = tela.querySelector('div');
  const copia = svg.cloneNode(true);
  area.append(copia);
  document.body.append(tela);
  const ajustar = () => {
    const { width, height } = svg.viewBox.baseVal;
    const largura = area.clientWidth;
    const altura = area.clientHeight;
    const deitado = altura > largura;
    const w = deitado ? Math.min(altura, (largura * width) / height) : Math.min(largura, (altura * width) / height);
    tela.querySelector('span').textContent = deitado ? 'Vire o celular para ler.' : '';
    copia.style.width = `${w}px`;
    copia.style.height = `${(w * height) / width}px`;
    copia.style.transform = `translate(-50%, -50%)${deitado ? ' rotate(90deg)' : ''}`;
  };
  // sair da aula também fecha
  const fechar = () => tela.close();
  tela.onclose = () => {
    window.removeEventListener('resize', ajustar);
    window.removeEventListener('hashchange', fechar);
    tela.remove();
  };
  tela.querySelector('button').onclick = fechar;
  window.addEventListener('resize', ajustar);
  window.addEventListener('hashchange', fechar);
  tela.showModal();
  ajustar();
}

async function telaLeitura(id, materialId, praticaId) {
  marcarNav('inicio');
  const t = await trilhaPorId(id);
  const i = t.materiais.findIndex((m) => m.id === materialId);
  if (i < 0) {
    throw new Error('Material não encontrado.');
  }
  const m = t.materiais[i];
  const texto = await buscar(`content/${id}/${m.arquivo}`, 'text');
  const indice = await indiceTrilha(t);
  const ant = t.materiais[i - 1];
  const prox = t.materiais[i + 1];
  const chave = `${id}/${m.id}`;
  estado.ultima = { trilha: id, material: m.id };
  salvar();
  app.innerHTML = `<div class="progresso-leitura cor-${esc(t.cor || 'azul')}" id="progresso-leitura"></div>
    <a class="voltar" href="#/trilha/${esc(id)}">← ${esc(t.titulo)}</a>
    <div class="leitor cor-${esc(t.cor || 'azul')}">
      <aside class="lateral">
        <h4>Nesta página</h4><ol class="sumario" id="sumario"></ol>
        <h4>Materiais</h4>
        <ol>${t.materiais.map((x) => `<li><a href="#/trilha/${esc(id)}/ler/${esc(x.id)}" ${x.id === m.id ? 'aria-current="page"' : ''}>${estado.lidos[`${id}/${x.id}`] ? '✓ ' : ''}${esc(x.titulo)}</a></li>`).join('')}</ol>
      </aside>
      <div>
        <article class="leitura"><h1>${esc(m.titulo)}</h1><div id="passos-aula"></div><div id="retomar"></div>${emMarkdown(texto)}</article>
        <section class="fim-aula" id="fim-aula"></section>
        <nav class="navegacao" aria-label="Materiais vizinhos">
          ${ant ? `<a href="#/trilha/${esc(id)}/ler/${esc(ant.id)}"><small>Anterior</small>${esc(ant.titulo)}</a>` : '<span></span>'}
          ${prox ? `<a class="prox" href="#/trilha/${esc(id)}/ler/${esc(prox.id)}"><small>Próximo</small>${esc(prox.titulo)}</a>` : ''}
        </nav>
      </div>
    </div>`;
  const artigo = app.querySelector('.leitura');
  renderizarFormulas(artigo);
  renderizarQuestoes(artigo, t, m);
  renderizarPraticas(artigo, t, m);
  prepararDesenhos(artigo);
  prepararRabiscos(artigo, t, m, praticaId);
  artigo.querySelectorAll('input[type=checkbox]:not([data-c])').forEach((caixa) => { caixa.disabled = true; });
  const sumario = document.getElementById('sumario');
  artigo.querySelectorAll('h3').forEach((h, k) => {
    h.id = `secao-${k + 1}`;
    const item = document.createElement('li');
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = h.textContent;
    botao.onclick = () => h.scrollIntoView({ behavior: 'smooth', block: 'start' });
    item.appendChild(botao);
    sumario.appendChild(item);
  });
  const barraLeitura = document.getElementById('progresso-leitura');
  aoRolar = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    barraLeitura.style.width = `${total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 100}%`;
  };
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();
  // grava o que o botão mostrava: outra aba pode ter concluído antes
  const concluir = (valor) => {
    estado.lidos[chave] = valor;
    const dia = diaDeHoje();
    if (estado.lidos[chave] && !dia.lidos.includes(chave)) {
      dia.lidos.push(chave);
      registrar('leitura');
    }
    salvar();
    const titulo = document.querySelector('#fim-aula h2');
    if (titulo) {
      titulo.tabIndex = -1;
      titulo.focus({ preventScroll: true });
    }
  };
  let desenhado = '';
  const desenharPassos = () => {
    const s = situacaoAula(t, m, indice);
    // salvar() roda a cada tecla: só redesenha quando algo desta área mudou
    const agora = JSON.stringify([s, passosDaAula(t, m, indice), criacoes(id).length, missoes().map((x) => x.feito)]);
    if (agora === desenhado) {
      return;
    }
    desenhado = agora;
    const alvo = document.getElementById('passos-aula');
    alvo.innerHTML = s.total ? `<div class="passos-aula">${m.habilidade ? `<p><small>Ao terminar, você vai saber</small><strong>${esc(m.habilidade)}</strong></p>` : ''}
      <div><span class="bolinhas" aria-hidden="true">${passosDaAula(t, m, indice).map((feito) => `<i class="${feito ? 'feito' : ''}"></i>`).join('')}</span><small>${s.feitos} de ${s.total} ${s.total === 1 ? 'exercício' : 'exercícios'}</small></div></div>` : '';
    const fim = document.getElementById('fim-aula');
    const meu = criacoes(id).filter((x) => x.modulo === m.id);
    const pronta = !s.faltam;
    const feitosHoje = missoes().filter((x) => x.feito).length;
    if (s.lido) {
      fim.className = 'fim-aula pronta';
      fim.innerHTML = `<h2>${s.total && pronta ? 'Aula concluída' : 'Aula lida'}</h2>
        ${s.total && pronta && m.habilidade ? `<p class="conquista"><small>Você já sabe</small><strong>${esc(m.habilidade)}</strong></p>` : ''}
        <p>${s.total ? `${s.feitos} de ${s.total} ${s.total === 1 ? 'exercício feito' : 'exercícios feitos'}${meu.length ? ` e ${meu.length} ${meu.length === 1 ? 'criação guardada' : 'criações guardadas'}` : ''}. ` : ''}Missões de hoje: ${feitosHoje} de 3.${s.total && pronta && s.nivel < 3 && itensDaAula(t, m, indice).length ? ' Amanhã, o treino vai conferir se ficou.' : ''}</p>${prox && situacaoAula(t, prox, indice).total ? `<p class="aviso">A próxima é <b>${esc(subtituloModulo(prox.titulo))}</b>. Pode ser agora ou amanhã.</p>` : ''}${avisoDoProjeto(t, m.id)}
        <div class="acoes">${prox ? `<a class="botao principal" href="#/trilha/${esc(id)}/ler/${esc(prox.id)}">Próxima aula</a>` : ''}<a class="botao" href="#/trilha/${esc(id)}">Voltar ao curso</a><button class="link" id="lido">Desmarcar</button></div>
        <div class="acoes extras">${s.total && pronta ? '<button id="chamar">Chamar um amigo para esta aula</button>' : ''}${Object.values(estado.lidos).filter(Boolean).length === 1 ? '<button id="lembrar">Lembrar de mim todo dia nesta hora</button>' : ''}</div>`;
      const chamar = document.getElementById('chamar');
      if (chamar) {
        chamar.onclick = (e) => copiarTexto(`Fiz a aula "${subtituloModulo(m.titulo)}". Falta você! Faça e me mostre o que criou:\n${enderecoDoHub(`trilha/${id}/ler/${m.id}`)}`, e.currentTarget);
      }
      const lembrar = document.getElementById('lembrar');
      if (lembrar) {
        lembrar.onclick = () => {
          baixarArquivo('lembrete-de-estudo.ics', lembreteDiario(new Date().toTimeString().slice(0, 5), estado.combinado), 'text/calendar');
          lembrar.textContent = 'Arquivo baixado. Abra para criar o aviso';
        };
      }
    } else {
      fim.className = 'fim-aula';
      fim.innerHTML = `${s.faltam ? `<p>${s.faltam === 1 ? 'Falta 1 exercício' : `Faltam ${s.faltam} exercícios`} nesta aula. É fazendo que fixa.</p>` : s.total ? '<p>Você fez todos os exercícios desta aula.</p>' : ''}
        <div class="acoes">${s.faltam ? '<button class="principal" id="ir-falta">Ir para o que falta</button>' : ''}<button id="lido" class="${s.faltam ? '' : 'principal'}">${s.faltam ? 'Concluir mesmo assim' : `Concluir aula · +${PONTOS.leitura} pontos`}</button></div>`;
    }
    document.getElementById('lido').onclick = () => concluir(!s.lido);
    const falta = document.getElementById('ir-falta');
    if (falta) {
      falta.onclick = () => {
        const blocos = [...artigo.querySelectorAll('.questao-inline'), ...artigo.querySelectorAll('.pratica')];
        const pendentes = blocos.filter((_, k) => !passosDaAula(t, m, indice)[k]);
        pendentes.sort((a, b) => a.offsetTop - b.offsetTop)[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
    }
  };
  desenharPassos();
  aoSalvar = desenharPassos;
  // volta para o texto logo depois do último exercício feito, para não pular a explicação
  const continuar = () => {
    const blocos = [...artigo.querySelectorAll('.questao-inline'), ...artigo.querySelectorAll('.pratica')];
    const feitos = passosDaAula(t, m, indice);
    const emOrdem = blocos.map((b, k) => ({ b, feito: feitos[k] })).sort((a, b) => a.b.offsetTop - b.b.offsetTop);
    const ultimo = emOrdem.map((x) => x.feito).lastIndexOf(true);
    // se depois do último não falta nada, o que falta foi pulado lá atrás
    const alvo = ultimo < emOrdem.length - 1 ? ultimo >= 0 && emOrdem[ultimo].b.nextElementSibling : (emOrdem.find((x) => !x.feito) || {}).b;
    if (alvo) {
      alvo.scrollIntoView({ block: 'start' });
    }
  };
  const aoEntrar = situacaoAula(t, m, indice);
  if (aoEntrar.feitos && aoEntrar.faltam && !praticaId) {
    document.getElementById('retomar').innerHTML = '<button type="button" class="principal">Continuar de onde parei</button>';
    document.querySelector('#retomar button').onclick = continuar;
  }
  if (praticaId === 'continuar') {
    aoAbrir = continuar;
  }
  if (praticaId && document.getElementById(`pratica-${praticaId}`)) {
    aoAbrir = () => {
      const alvo = document.getElementById(`pratica-${praticaId}`);
      alvo.scrollIntoView({ block: 'start' });
      if (alvo.matches('.rabiscando > *')) {
        focar(alvo.querySelector('strong'));
      }
    };
  }
}

/* ---------- Simulado ---------- */

function formatarTempo(segundos) {
  const s = Math.max(0, Math.floor(segundos));
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
}

function calcularNota(prova, respostas) {
  const acertos = {};
  prova.blocos.forEach((b) => { acertos[b.id] = 0; });
  prova.questoes.forEach((q) => {
    if (respostas[q.n] === q.resposta) {
      acertos[q.bloco] += 1;
    }
  });
  const grupos = prova.grupos.map((g) => {
    const pontos = g.blocos.reduce((soma, b) => soma + acertos[b], 0);
    const zerou = g.naoZerar && g.blocos.some((b) => acertos[b] === 0);
    return { titulo: g.titulo, pontos, total: prova.questoes.filter((q) => g.blocos.includes(q.bloco)).length, minimo: g.minimo, meta: g.meta, aprovado: pontos >= g.minimo && !zerou, zerou };
  });
  return { acertos, grupos, total: Object.values(acertos).reduce((a, b) => a + b, 0), aprovado: grupos.every((g) => g.aprovado) };
}

function questaoHtml(q, respostas, corrigida) {
  const marcada = respostas[q.n];
  const alternativas = Object.entries(q.alternativas).map(([letra, texto]) => {
    const classe = corrigida ? (letra === q.resposta ? 'certa' : letra === marcada ? 'errada' : '') : '';
    return `<label class="alt ${classe}"><input type="radio" name="q${q.n}" value="${letra}" ${marcada === letra ? 'checked' : ''} ${corrigida ? 'disabled' : ''}>
      <span>(${letra}) ${esc(texto)}</span></label>`;
  }).join('');
  const rodape = corrigida ? `<p class="expl"><strong>Resposta ${esc(q.resposta)}.</strong> ${esc(q.explicacao)}${marcada ? '' : ' Questão em branco.'}</p>` : '';
  return `<div class="questao" id="q-${q.n}"><fieldset><legend><span class="n">${q.n}</span>${esc(q.enunciado)}</legend>${alternativas}</fieldset>${rodape}</div>`;
}

function provaHtml(prova, respostas, corrigida) {
  let html = '';
  let passagemMostrada = false;
  prova.blocos.forEach((b) => {
    html += `<h2 class="bloco-titulo">${esc(b.titulo)}</h2>`;
    prova.questoes.filter((q) => q.bloco === b.id).forEach((q) => {
      if (q.passagem && !passagemMostrada) {
        html += `<div class="passagem">${emMarkdown(prova.passagens[q.passagem])}</div>`;
        passagemMostrada = true;
      }
      html += questaoHtml(q, respostas, corrigida);
    });
  });
  return html;
}

function mapaHtml(prova, respostas, corrigida) {
  return `<div class="mapa-grade">${prova.questoes.map((q) => {
    const classe = corrigida ? (respostas[q.n] === q.resposta ? 'certa' : 'errada') : (respostas[q.n] ? 'feita' : '');
    return `<button type="button" class="${classe}" data-ir="${q.n}" aria-label="Ir para a questão ${q.n}">${q.n}</button>`;
  }).join('')}</div>`;
}

function ligarMapa() {
  app.querySelectorAll('[data-ir]').forEach((botao) => {
    botao.onclick = () => document.getElementById(`q-${botao.dataset.ir}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function registrarEntrega(id, a, prova, respostas) {
  let respondidas = 0;
  prova.questoes.forEach((q) => {
    const marcada = respostas[q.n];
    if (!marcada) {
      return;
    }
    respondidas += 1;
    const certo = marcada === q.resposta;
    const chave = `${id}/${a.id}/${q.n}`;
    registrarTopico(id, q.modulo, certo);
    if (certo) {
      delete estado.erros[chave];
    } else {
      guardarErro(chave, {
        trilha: id, modulo: q.modulo, origem: `${prova.titulo}, questão ${q.n}`,
        enunciado: q.enunciado, alternativas: q.alternativas, resposta: q.resposta, explicacao: q.explicacao,
        passagem: q.passagem ? prova.passagens[q.passagem] : undefined,
      });
    }
  });
  if (respondidas) {
    registrar('questao', respondidas);
  }
}

async function telaAvaliacao(id, avaliacaoId) {
  clearInterval(cronometro);
  marcarNav('inicio');
  const t = await trilhaPorId(id);
  const a = t.avaliacoes.find((x) => x.id === avaliacaoId);
  if (!a) {
    throw new Error('Avaliação não encontrada.');
  }
  const prova = await buscar(`content/${id}/${a.arquivo}`);
  const chave = `${id}/${a.id}`;
  const rascunho = estado.rascunhos[chave];
  const cor = esc(t.cor || 'azul');
  if (!rascunho) {
    const nota = melhorNota(id, a.id);
    app.innerHTML = `<a class="voltar" href="#/trilha/${esc(id)}">← ${esc(t.titulo)}</a>
      <section class="cabecalho-trilha cor-${cor}"><span class="etiqueta">Simulado</span><h1>${esc(prova.titulo)}</h1>
      <p class="sub">${esc(prova.descricao)}</p>
      <div class="numeros"><div class="numero"><b>${prova.questoes.length}</b><span>questões</span></div>
      <div class="numero"><b>${prova.minutos} min</b><span>tempo de prova</span></div>
      ${nota ? `<div class="numero"><b>${esc(nota.total)}/${esc(nota.de)}</b><span>sua melhor nota</span></div>` : ''}</div>
      <p>Mínimos: ${prova.grupos.map((g) => `${esc(g.titulo)} ${g.minimo} (meta ${g.meta})`).join(' · ')}. As respostas ficam salvas enquanto você faz a prova. As que você errar vão para o caderno de erros.</p>
      <div class="acoes"><button class="principal" id="iniciar">Iniciar agora</button></div></section>`;
    document.getElementById('iniciar').onclick = () => {
      estado.rascunhos[chave] = { inicio: Date.now(), respostas: {} };
      salvar();
      telaAvaliacao(id, avaliacaoId);
    };
    return;
  }
  app.innerHTML = `<a class="voltar" href="#/trilha/${esc(id)}">← ${esc(t.titulo)}</a><h1>${esc(prova.titulo)}</h1>
    <div class="prova cor-${cor}">
      <div>${provaHtml(prova, rascunho.respostas, false)}
        <div class="acoes"><button class="principal" id="entregar2">Entregar prova</button><button id="descartar">Descartar tentativa</button></div></div>
      <aside class="mapa" aria-label="Mapa de questões"><div class="tempo" id="tempo"></div><small id="cont"></small>
        <div id="mapa">${mapaHtml(prova, rascunho.respostas, false)}</div>
        <button class="principal" id="entregar">Entregar</button></aside>
    </div>`;
  const atualizar = () => {
    const decorrido = (Date.now() - rascunho.inicio) / 1000;
    const restante = prova.minutos * 60 - decorrido;
    const tempo = document.getElementById('tempo');
    if (tempo) {
      tempo.textContent = restante >= 0 ? formatarTempo(restante) : `+${formatarTempo(-restante)}`;
      tempo.className = `tempo ${restante < 0 ? 'ruim' : ''}`;
      document.getElementById('cont').textContent = `${Object.keys(rascunho.respostas).length} de ${prova.questoes.length} respondidas`;
    }
  };
  atualizar();
  ligarMapa();
  cronometro = setInterval(atualizar, 1000);
  // a mesma prova pode estar aberta em outra aba: junta as respostas; se já foi entregue lá, recomeça a tela
  const juntar = () => {
    const atual = estado.rascunhos[chave];
    if (!atual || atual.inicio !== rascunho.inicio) {
      telaAvaliacao(id, avaliacaoId);
      return false;
    }
    Object.assign(rascunho.respostas, atual.respostas);
    return true;
  };
  app.onchange = (evento) => {
    if (evento.target.matches('input[type=radio]')) {
      if (!juntar()) {
        return;
      }
      rascunho.respostas[evento.target.name.slice(1)] = evento.target.value;
      estado.rascunhos[chave] = rascunho; // outra aba pode ter trocado o estado
      salvar();
      document.getElementById('mapa').innerHTML = mapaHtml(prova, rascunho.respostas, false);
      ligarMapa();
      atualizar();
    }
  };
  const entregar = () => {
    if (!juntar()) {
      return;
    }
    const faltam = prova.questoes.length - Object.keys(rascunho.respostas).length;
    if (faltam > 0 && !window.confirm(`${faltam === 1 ? 'Falta 1 questão' : `Faltam ${faltam} questões`}. Entregar mesmo assim?`)) {
      return;
    }
    const nota = calcularNota(prova, rascunho.respostas);
    registrarEntrega(id, a, prova, rascunho.respostas);
    estado.tentativas.push({
      trilha: id, avaliacao: a.id, titulo: prova.titulo, data: new Date().toISOString(),
      segundos: Math.round((Date.now() - rascunho.inicio) / 1000), respostas: rascunho.respostas,
      total: nota.total, de: prova.questoes.length, aprovado: nota.aprovado,
      grupos: nota.grupos.map((g) => ({ titulo: g.titulo, pontos: g.pontos, total: g.total })),
    });
    delete estado.rascunhos[chave];
    salvar();
    window.location.hash = `#/resultado/${estado.tentativas.length - 1}`;
  };
  document.getElementById('entregar').onclick = entregar;
  document.getElementById('entregar2').onclick = entregar;
  document.getElementById('descartar').onclick = () => {
    if (window.confirm('Descartar esta tentativa e as respostas marcadas?')) {
      delete estado.rascunhos[chave];
      salvar();
      telaAvaliacao(id, avaliacaoId);
    }
  };
}

async function telaResultado(indice) {
  marcarNav('progresso');
  const r = estado.tentativas[Number(indice)];
  if (!r) {
    throw new Error('Tentativa não encontrada.');
  }
  const t = await trilhaPorId(r.trilha);
  const a = t.avaliacoes.find((x) => x.id === r.avaliacao);
  const prova = await buscar(`content/${r.trilha}/${a.arquivo}`);
  const nota = calcularNota(prova, r.respostas);
  const erradas = prova.questoes.filter((q) => r.respostas[q.n] && r.respostas[q.n] !== q.resposta).length;
  const resumo = `${estado.nome || 'Resultado'} — ${prova.titulo} (${t.titulo}): ${nota.total}/${prova.questoes.length} (${nota.grupos.map((g) => `${g.titulo} ${g.pontos}/${g.total}`).join('; ')}) em ${formatarTempo(r.segundos)}.`;
  app.innerHTML = `<a class="voltar" href="#/trilha/${esc(r.trilha)}">← ${esc(t.titulo)}</a>
    <h1>Resultado: ${nota.total} de ${prova.questoes.length}</h1>
    <span class="selo ${nota.aprovado ? 'ok' : 'ruim'}">${t.tipo === 'curso'
    ? (nota.aprovado ? 'Aprovado na avaliação' : 'Abaixo da nota mínima: revise os tópicos e tente de novo')
    : (nota.aprovado ? 'Passaria nos mínimos da prova' : 'Ficaria abaixo dos mínimos da prova')}</span>
    <div class="placar cor-${esc(t.cor || 'azul')}">${nota.grupos.map((g) => `<div>${esc(g.titulo)}<b>${g.pontos}/${g.total}</b>
      <div class="barra-prog"><i style="width:${Math.round((g.pontos / g.total) * 100)}%"></i><span class="marca-min" style="left:${Math.round((g.minimo / g.total) * 100)}%"></span></div>
      <small class="${g.aprovado ? 'ok' : 'ruim'}">mínimo ${g.minimo}${g.zerou ? ', disciplina zerada' : ''} · meta ${g.meta}</small></div>`).join('')}
      <div>Tempo<b>${formatarTempo(r.segundos)}</b><small>de ${prova.minutos} min</small></div></div>
    <p class="aviso">Por disciplina: ${prova.blocos.map((b) => `${esc(b.titulo)} ${nota.acertos[b.id]}`).join(' · ')}.</p>
    <div class="acoes">${erradas ? `<a class="botao principal" href="#/revisar/${esc(r.trilha)}">Refazer as ${erradas} que errei</a>` : ''}
      <a class="botao" href="#/trilha/${esc(r.trilha)}">Ver desempenho por tópico</a>
      <button id="copiar">Copiar resultado para enviar</button><a class="botao" href="#/trilha/${esc(r.trilha)}/avaliacao/${esc(r.avaliacao)}">Fazer de novo</a></div>
    <div class="prova cor-${esc(t.cor || 'azul')}"><div>${provaHtml(prova, r.respostas, true)}</div>
      <aside class="mapa" aria-label="Mapa de acertos"><strong>Mapa de acertos</strong>${mapaHtml(prova, r.respostas, true)}</aside></div>`;
  ligarMapa();
  document.getElementById('copiar').onclick = async (evento) => {
    try {
      await navigator.clipboard.writeText(resumo);
      evento.target.textContent = 'Copiado';
    } catch (erro) {
      window.prompt('Copie o resultado:', resumo);
    }
  };
}

/* ---------- Caderno de erros ---------- */

async function telaRevisar(filtro) {
  marcarNav('revisar');
  const cat = await catalogo();
  const trilha = (id) => cat.trilhas.find((t) => t.id === id) || { titulo: id, materiais: [], cor: 'cinza' };
  const entradas = () => Object.entries(estado.erros).filter(([, e]) => !filtro || e.trilha === filtro);
  const lista = entradas();
  if (!lista.length) {
    app.innerHTML = `<h1>Caderno de erros</h1>
      <p class="sub">Toda questão que você errar, no simulado ou nos testes rápidos da leitura, aparece aqui. Você refaz até acertar, e ela sai do caderno.</p>
      <p class="selo ok">Nada para refazer${filtro ? ' nesta trilha' : ''}.</p>
      <p><a href="#/">Voltar ao início</a></p>`;
    return;
  }
  const porTrilha = {};
  lista.forEach(([, e]) => { porTrilha[e.trilha] = (porTrilha[e.trilha] || 0) + 1; });
  const nomeModulo = (e) => {
    const m = trilha(e.trilha).materiais.find((x) => x.id === e.modulo);
    return m ? subtituloModulo(m.titulo) : '';
  };
  app.innerHTML = `${filtro ? `<a class="voltar" href="#/trilha/${esc(filtro)}">← ${esc(trilha(filtro).titulo)}</a>` : ''}
    <h1>Caderno de erros</h1>
    <p class="sub">${lista.length} ${lista.length === 1 ? 'questão' : 'questões'} para refazer. Quem acerta sai do caderno; quem erra de novo continua.</p>
    <div class="acoes"><button class="principal" id="comecar">Refazer ${filtro || Object.keys(porTrilha).length === 1 ? 'agora' : 'todas'}</button>
      ${!filtro && Object.keys(porTrilha).length > 1 ? Object.entries(porTrilha).map(([id, n]) => `<a class="botao" href="#/revisar/${esc(id)}">${esc(trilha(id).titulo)} · ${n}</a>`).join('') : ''}
      ${filtro ? '<a class="botao" href="#/revisar">Ver todas as trilhas</a>' : ''}</div>
    <ul class="lista-erros">${lista.map(([, e]) => `<li class="cor-${esc(trilha(e.trilha).cor)}"><span class="etiqueta">${esc(nomeModulo(e) || trilha(e.trilha).titulo)}</span>
      <p>${esc(e.enunciado)}</p><small class="aviso">${esc(e.origem || '')} · errada ${esc(e.vezes)} ${e.vezes === 1 ? 'vez' : 'vezes'}</small></li>`).join('')}</ul>`;
  document.getElementById('comecar').onclick = () => {
    const fila = entradas().map(([chave]) => chave);
    let i = 0;
    let acertos = 0;
    const desenhar = () => {
      if (i >= fila.length) {
        app.innerHTML = `<h1>Revisão concluída</h1><p class="sub">Você acertou ${acertos} de ${fila.length}. ${fila.length - acertos ? 'As que errou continuam no caderno para amanhã.' : 'O caderno ficou limpo.'}</p>
          <div class="acoes"><a class="botao principal" href="#/">Voltar ao início</a>${fila.length - acertos ? '<button id="denovo">Refazer as que faltaram</button>' : ''}</div>`;
        const denovo = document.getElementById('denovo');
        if (denovo) {
          denovo.onclick = () => telaRevisar(filtro);
        }
        return;
      }
      const chave = fila[i];
      const e = estado.erros[chave];
      if (!e) { // resolvida em outra aba
        fila.splice(i, 1);
        desenhar();
        return;
      }
      const t = trilha(e.trilha);
      app.innerHTML = `<div class="cartas cor-${esc(t.cor)}"><div class="meta"><span>Questão ${i + 1} de ${fila.length}</span><span>${acertos} acertos</span></div>
        ${barra(Math.round((i / fila.length) * 100))}
        ${e.passagem ? `<details class="passagem"><summary>Ver o texto da questão</summary>${emMarkdown(e.passagem)}</details>` : ''}
        <div class="questao-inline" id="caixa"></div>
        <div class="acoes"><button class="principal" id="seguir" hidden>Próxima →</button></div></div>`;
      questaoInterativa(document.getElementById('caixa'), e, {
        rotulo: nomeModulo(e) || t.titulo,
        aoResponder: (letra, certo) => {
          registrar('questao');
          registrarTopico(e.trilha, e.modulo, certo);
          if (certo) {
            acertos += 1;
            delete estado.erros[chave];
          } else {
            e.vezes += 1;
          }
          salvar();
          const seguir = document.getElementById('seguir');
          seguir.hidden = false;
          seguir.focus();
        },
      });
      document.getElementById('seguir').onclick = () => { i += 1; desenhar(); focar(document.getElementById('caixa') || app); };
    };
    desenhar();
  };
}

/* ---------- Flashcards ---------- */

async function explorarCartas(t, todas) {
  const cartas = [...todas];
  let i = 0;
  let virada = false;
  const desenhar = () => {
    const c = cartas[i];
    app.innerHTML = `<a class="voltar" href="#/trilha/${esc(t.id)}/flashcards">← Sessão de hoje</a>
      <div class="cartas cor-${esc(t.cor || 'azul')}">
        <h1>Todos os cartões</h1>
        <div class="meta"><span>Cartão ${i + 1} de ${cartas.length}</span><span>Modo livre: não altera as revisões</span></div>
        <button class="carta ${virada ? 'virada' : ''}" id="virar">
          <span class="carta-interna"><span class="face" aria-hidden="${virada}"><small>Pergunta</small>${esc(c.frente)}</span><span class="face verso" aria-hidden="${!virada}"><small>Resposta</small>${esc(c.verso)}</span></span>
        </button>
        <div class="acoes"><button id="ant">← Anterior</button><button id="misturar">Embaralhar</button><button id="prox">Próximo →</button></div>
        ${c.meu ? '<p><button class="link" id="apagar-cartao">Apagar este cartão, que é meu</button></p>' : ''}
      </div>`;
    const apagar = document.getElementById('apagar-cartao');
    if (apagar) {
      apagar.onclick = () => {
        if (!apagar.dataset.certeza) {
          apagar.dataset.certeza = '1';
          apagar.textContent = 'Apagar mesmo?';
          return;
        }
        estado.cartoes[t.id] = estado.cartoes[t.id].filter((x) => x.frente !== c.frente);
        delete srsTrilha(t.id)[c.frente];
        cartas.splice(i, 1);
        i = Math.min(i, cartas.length - 1);
        virada = false;
        salvar();
        desenhar();
      };
    }
    const ir = (passo) => { i = (i + passo + cartas.length) % cartas.length; virada = false; desenhar(); };
    document.getElementById('virar').onclick = () => {
      virada = !virada;
      document.getElementById('virar').classList.toggle('virada', virada);
      app.querySelectorAll('.face').forEach((f, k) => f.setAttribute('aria-hidden', String(virada === (k === 0))));
    };
    document.getElementById('ant').onclick = () => ir(-1);
    document.getElementById('prox').onclick = () => ir(1);
    document.getElementById('misturar').onclick = () => {
      for (let k = cartas.length - 1; k > 0; k -= 1) {
        const j = Math.floor(Math.random() * (k + 1));
        [cartas[k], cartas[j]] = [cartas[j], cartas[k]];
      }
      i = 0;
      virada = false;
      desenhar();
    };
  };
  window.onkeydown = (evento) => {
    if (!document.getElementById('virar')) {
      return;
    }
    if (evento.key === 'ArrowRight') {
      document.getElementById('prox').click();
    } else if (evento.key === 'ArrowLeft') {
      document.getElementById('ant').click();
    } else if (evento.key === ' ' && evento.target === document.body) {
      evento.preventDefault();
      document.getElementById('virar').click();
    }
  };
  desenhar();
}

async function telaFlashcards(id, modo) {
  marcarNav('inicio');
  const t = await trilhaPorId(id);
  const todas = await cartoesDaTrilha(t);
  if (modo === 'todos') {
    await explorarCartas(t, todas);
    return;
  }
  const { devidas, novas, ineditas } = filaDeHoje(id, todas);
  const fila = [...devidas, ...novas];
  let virada = false;
  let feitas = 0;
  const cor = esc(t.cor || 'azul');
  const criado = (c) => {
    todas.unshift(c);
    fila.push(c);
    virada = false;
    desenhar();
    document.getElementById('novo-cartao').insertAdjacentHTML('afterbegin', '<p class="selo ok" role="status">Cartão guardado. Ele já entrou na fila de hoje.</p>');
  };
  const desenhar = () => {
    const est = estatisticasCartas(id, todas);
    const chips = `<div class="chips"><span>${est.novas} ${est.novas === 1 ? 'novo' : 'novos'}</span><span>${est.aprendendo} aprendendo</span><span class="ok">${est.dominadas} ${est.dominadas === 1 ? 'dominado' : 'dominados'}</span></div>`;
    if (!fila.length) {
      const srs = srsTrilha(id);
      const futuras = Object.values(srs).map((x) => x.proxima).filter((d) => d > dataLocal()).sort();
      const { ineditas: restam, guardadas } = filaDeHoje(id, todas);
      app.innerHTML = `<a class="voltar" href="#/trilha/${esc(id)}">← ${esc(t.titulo)}</a>
        <div class="cartas cor-${cor}"><h1>${feitas ? 'Sessão de hoje concluída' : 'Nada para revisar agora'}</h1>
        <p class="sub">${feitas ? `Você revisou ${feitas} ${feitas === 1 ? 'cartão' : 'cartões'}. ` : ''}${futuras.length ? `A próxima revisão é em ${esc(formatarData(futuras[0]))}.` : ''} Cada cartão volta no momento em que você estaria quase esquecendo.</p>
        ${chips}${barra(Math.round((est.dominadas / todas.length) * 100))}
        ${guardadas ? `<p class="aviso">${guardadas === 1 ? '1 cartão espera' : `${guardadas} cartões esperam`} você terminar a aula do assunto. <button class="link" id="liberar">Quero todos agora</button></p>` : ''}
        <div class="acoes">${restam ? `<button class="principal" id="mais">Aprender mais ${restam === 1 ? '1 novo' : `${Math.min(NOVAS_POR_DIA, restam)} novos`}</button>` : ''}<a class="botao" href="#/trilha/${esc(id)}/flashcards/todos">Ver todos os cartões</a></div><div id="novo-cartao"></div></div>`;
      montarNovoCartao(id, todas, criado);
      const liberar = document.getElementById('liberar');
      if (liberar) {
        liberar.onclick = () => {
          estado.cartasLivres[id] = true;
          salvar();
          telaFlashcards(id);
        };
      }
      const mais = document.getElementById('mais');
      if (mais) {
        mais.onclick = () => {
          const dia = diaDeHoje();
          dia.extras[id] = (dia.extras[id] || 0) + NOVAS_POR_DIA;
          salvar();
          telaFlashcards(id);
        };
      }
      return;
    }
    const c = fila[0];
    const srs = srsTrilha(id);
    const caixa = srs[c.frente] ? srs[c.frente].caixa : 0;
    const ineditos = fila.filter((x) => !srs[x.frente]).length;
    const opcoes = [['errei', 'Errei', '1'], ['dificil', 'Difícil', '2'], ['facil', 'Fácil', '3']];
    app.innerHTML = `<a class="voltar" href="#/trilha/${esc(id)}">← ${esc(t.titulo)}</a>
      <div class="cartas cor-${cor}">
        <h1>Flashcards de hoje</h1>
        <div class="meta"><span>${fila.length === 1 ? 'Falta 1' : `Faltam ${fila.length}`}${ineditas && novas.length ? ` · ${ineditos === 1 ? '1 novo' : `${ineditos} novos`}` : ''}</span><span>${feitas} ${feitas === 1 ? 'revisado' : 'revisados'}</span></div>
        ${chips}
        <button class="carta ${virada ? 'virada' : ''}" id="virar">
          <span class="carta-interna"><span class="face" aria-hidden="${virada}">${c.meu ? '<em class="nova">Seu cartão</em>' : caixa ? '' : '<em class="nova">Novo</em>'}<small>Pergunta</small>${esc(c.frente)}</span><span class="face verso" aria-hidden="${!virada}"><small>Resposta</small>${esc(c.verso)}</span></span>
        </button>
        <div class="acoes notas" id="notas">${virada
          ? opcoes.map(([nota, rotulo, tecla]) => `<button class="nota-${nota}" data-nota="${nota}"><b>${rotulo}</b><small>${nota === 'errei' ? 'volta já' : textoDias(proximoIntervalo(caixa, nota).dias)}<span class="tecla"> · tecla ${tecla}</span></small></button>`).join('')
          : '<button class="principal" id="mostrar">Mostrar resposta</button>'}</div>
        <p class="aviso">Tente lembrar antes de virar. Seja honesto na nota: é ela que decide quando o cartão volta.</p>
        <p class="aviso"><a href="#/trilha/${esc(id)}/flashcards/todos">Ver todos os cartões em modo livre</a></p><div id="novo-cartao"></div>
      </div>`;
    montarNovoCartao(id, todas, criado);
    const virar = () => { virada = true; desenhar(); focar(document.getElementById('virar')); };
    document.getElementById('virar').onclick = () => { if (!virada) { virar(); } };
    const mostrar = document.getElementById('mostrar');
    if (mostrar) {
      mostrar.onclick = virar;
    }
    app.querySelectorAll('[data-nota]').forEach((botao) => {
      botao.onclick = () => {
        avaliarCarta(id, c.frente, botao.dataset.nota);
        feitas += 1;
        fila.shift();
        if (botao.dataset.nota === 'errei') {
          fila.push(c);
        }
        virada = false;
        desenhar();
        focar(document.getElementById('virar') || app);
      };
    });
  };
  window.onkeydown = (evento) => {
    if (!document.getElementById('virar') || evento.target.matches('input, select, textarea')) {
      return;
    }
    if ((evento.key === ' ' || evento.key === 'Enter') && !virada && !evento.target.closest('a, button, summary')) {
      evento.preventDefault();
      virada = true;
      desenhar();
      focar(document.getElementById('virar'));
    } else if (virada && ['1', '2', '3'].includes(evento.key)) {
      const botao = app.querySelectorAll('[data-nota]')[Number(evento.key) - 1];
      if (botao) {
        botao.click();
      }
    }
  };
  desenhar();
}

/* ---------- Progresso ---------- */

/** O arquivo pode ter sido alterado por fora: só entra o que tem o formato esperado, e nada vira código. */
function limparBackup(dados) {
  const base = estadoVazio();
  const limpo = {};
  Object.keys(base).forEach((c) => {
    const [valor, padrao] = [dados[c], base[c]];
    if (padrao === null ? !Array.isArray(valor) && (valor === null || typeof valor === 'object') : valor != null && typeof valor === typeof padrao && Array.isArray(valor) === Array.isArray(padrao)) {
      limpo[c] = valor;
    }
  });
  ['dias', 'dominio', 'erros', 'praticas', 'topicos', 'srs', 'rascunhos', 'cartoes', 'desenhos'].forEach((c) => {
    Object.entries(limpo[c] || {}).forEach(([k, v]) => {
      if (!v || typeof v !== 'object') {
        delete limpo[c][k];
      }
    });
  });
  ['tentativas', 'treinos'].forEach((c) => { limpo[c] = (limpo[c] || []).filter((x) => x && typeof x === 'object'); });
  Object.entries(limpo.desenhos || {}).forEach(([k, d]) => {
    if (![d.primeiro, d.ultimo].every((x) => x && typeof x === 'object' && typeof x.data === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x.data) && Array.isArray(x.tracos) && x.tracos.every(Array.isArray))) {
      delete limpo.desenhos[k];
    } else {
      d.vezes = Math.max(1, Math.floor(Number(d.vezes)) || 1);
    }
  });
  Object.values(limpo.erros || {}).forEach((e) => {
    e.vezes = Number(e.vezes) || 1;
    if (e.passagem) {
      e.passagem = String(e.passagem).replace(/</g, '&lt;').replace(/(javascript|data|vbscript)\s*:/gi, '');
    }
  });
  return limpo;
}

async function telaProgresso() {
  marcarNav('progresso');
  const cat = await catalogo();
  const ativas = cat.trilhas.filter((t) => t.status === 'ativa');
  const nomeTrilha = (id) => (cat.trilhas.find((t) => t.id === id) || {}).titulo || id;
  const dias = Object.values(estado.dias);
  const totais = {
    pontos: dias.reduce((s, d) => s + (d.pontos || 0), 0),
    cartas: dias.reduce((s, d) => s + (d.cartas || 0), 0),
    exercicios: dias.reduce((s, d) => s + exerciciosDoDia(d), 0),
    ativos: dias.filter((d) => d.pontos > 0).length,
  };
  const linhas = estado.tentativas.map((r, i) => ({ r, i })).reverse().map(({ r, i }) => `<tr>
    <td>${esc(new Date(r.data).toLocaleDateString('pt-BR'))}</td><td>${esc(nomeTrilha(r.trilha))}</td>
    <td><span class="${r.aprovado ? 'ok' : 'ruim'}">${esc(r.total)}/${esc(r.de)}</span></td><td><a href="#/resultado/${i}">ver correção</a></td></tr>`).join('');
  const habilidades = [];
  const ultima = (estado.ultima || {}).trilha;
  const emOrdem = ativas.filter(trilhaIniciada).sort((a, b) => (b.id === ultima) - (a.id === ultima));
  for (const t of emOrdem) {
    habilidades.push(`<details class="grupo-criacoes" ${habilidades.length ? '' : 'open'}><summary><h3>${esc(t.titulo)}</h3></summary>${await evolucaoHtml(t)}</details>`);
  }
  const semana = resumoDaSemana();
  const semanas = semanasHtml(semana);
  const iniciadas = await Promise.all(ativas.filter(trilhaIniciada).map(async (t) => ({ t, indice: await indiceTrilha(t) })));
  const antesDepois = melhorAntesDepois(iniciadas);
  const precisao = precisaoHtml();
  const praticadas = iniciadas.reduce((s, { t, indice }) => s + t.materiais.filter((m) => m.id.startsWith('modulo') && situacaoAula(t, m, indice).nivel >= 2).length, 0);
  app.innerHTML = `<h1>Minha evolução</h1>
    ${subidaHtml(praticadas)}
    <div class="numeros">
      <div class="numero"><b>${sequencia()}</b><span>${sequencia() === 1 ? 'dia seguido' : 'dias seguidos'}</span></div>
      <div class="numero"><b>${totais.ativos}</b><span>${totais.ativos === 1 ? 'dia estudado' : 'dias estudados'}</span></div>
      <div class="numero"><b>${totais.exercicios}</b><span>${totais.exercicios === 1 ? 'exercício feito' : 'exercícios feitos'}</span></div>
      <div class="numero"><b>${criacoes().length}</b><span>${criacoes().length === 1 ? 'criação sua' : 'criações suas'}</span></div>
    </div>
    ${habilidades.length ? `<h2>O que eu já sei fazer</h2>${habilidades.join('')}` : '<h2>O que eu já sei fazer</h2><p class="aviso">Faça os exercícios da primeira aula e a sua lista começa aqui.</p>'}
    ${antesDepois ? `<h2>Seu antes e depois</h2><p class="aviso">O mesmo exercício, escrito por você em dois momentos.</p><div class="pratica criar">${antesDepois}</div>` : ''}
    ${semanas ? `<h2>Você contra você</h2>${semanas}<div class="acoes"><button id="copiar-semana">Copiar para mandar ao meu parceiro de estudo</button></div>` : ''}
    ${calendarioHtml()}
    ${marcosHtml(iniciadas)}
    ${precisao}
    <p class="aviso">${totais.pontos} pontos no total${totais.cartas ? ` · ${totais.cartas} ${totais.cartas === 1 ? 'cartão revisado' : 'cartões revisados'}` : ''}</p>
    <h2>Seus dados</h2>
    <label for="nome">Seu nome, usado na saudação e no resultado copiado</label><br>
    <input type="text" id="nome" value="${esc(estado.nome)}" maxlength="60">
    ${emOrdem.length ? `<h2>Seus cursos</h2>
    <div class="grade">${emOrdem.map((t) => { const p = progressoTrilha(t); const n = melhorNota(t.id); return `<a class="trilha-cartao cor-${esc(t.cor || 'azul')}" href="#/trilha/${esc(t.id)}">
      <h3>${esc(t.titulo)}</h3>${barra(p.pct)}<div class="meta"><span>${p.lidos} de ${p.total} lidos</span><span>${n ? `Melhor: ${esc(n.total)}/${esc(n.de)}` : 'Sem simulado'}</span></div></a>`; }).join('')}</div>` : ''}
    ${linhas ? `<h2>Simulados entregues</h2><div class="hist-caixa"><table class="hist"><thead><tr><th>Data</th><th>Trilha</th><th>Nota</th><th></th></tr></thead><tbody>${linhas}</tbody></table></div>` : ''}
    <h2>Backup</h2>
    <p class="aviso">Tudo aqui fica só neste navegador. Para usar em outro aparelho, baixe o backup e restaure lá.</p>
    <div class="acoes"><button id="exportar">Baixar backup</button><button id="restaurar">Restaurar backup</button><input type="file" id="importar" accept="application/json,.json" hidden></div>
    <p class="alerta" id="msg" role="status"></p>`;
  ligarSubida();
  if (semanas) {
    document.getElementById('copiar-semana').onclick = (evento) => copiarTexto(textoDaSemana(semana), evento.currentTarget);
  }
  document.getElementById('nome').oninput = (evento) => { estado.nome = evento.target.value; salvar(); };
  document.getElementById('exportar').onclick = () => {
    baixarArquivo('hub-estudos-backup.json', JSON.stringify(estado, null, 2), 'application/json');
  };
  document.getElementById('restaurar').onclick = () => document.getElementById('importar').click();
  document.getElementById('importar').onchange = async (evento) => {
    try {
      const dados = JSON.parse(await evento.target.files[0].text());
      if (!Array.isArray(dados.tentativas)) {
        throw new Error('formato');
      }
      const msg = document.getElementById('msg');
      msg.innerHTML = 'Isto troca o progresso deste navegador pelo do arquivo. Se precisar do atual, baixe um backup antes. <button type="button" id="trocar">Trocar mesmo assim</button>';
      document.getElementById('trocar').onclick = async () => {
        const antes = JSON.stringify(estado);
        // campo que não existe no arquivo volta ao padrão, para não misturar dois progressos
        Object.assign(estado, estadoVazio(), limparBackup(dados));
        // número é número: o arquivo pode ter sido alterado por fora
        const numeros = (x) => Object.keys(x || {}).forEach((c) => { if ((typeof x[c] !== 'object' || (Array.isArray(x[c]) && c === 'pontos')) && !['data', 'dia', 'trilha'].includes(c)) { x[c] = Number(x[c]) || 0; } });
        [...Object.values(estado.dias), ...Object.values(estado.dominio), ...estado.treinos].forEach(numeros);
        estado.meta = Number(estado.meta) || 30;
        try {
          salvar();
          await telaProgresso();
        } catch (erro) { // arquivo com defeito: devolve o progresso que estava aqui
          Object.assign(estado, estadoVazio(), JSON.parse(antes));
          salvar();
          await telaProgresso();
          document.getElementById('msg').textContent = 'Este arquivo está com defeito. O seu progresso continua como estava.';
        }
      };
    } catch (erro) {
      document.getElementById('msg').textContent = 'Arquivo de backup inválido.';
    }
    evento.target.value = '';
  };
}

/* ---------- Tema e rotas ---------- */

function alternarTema() {
  const raiz = document.documentElement;
  const escuroAgora = raiz.dataset.theme ? raiz.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  raiz.dataset.theme = escuroAgora ? 'light' : 'dark';
  try {
    localStorage.setItem(CHAVE_TEMA, raiz.dataset.theme);
  } catch (erro) {
    console.warn('Não foi possível salvar o tema.', erro);
  }
}

let abrindo = false;
let diaDaTela = '';
let abrirDeNovo = false;

/** Uma tela por vez: se a pessoa tocar em outro link no meio, abre só o último. */
async function rotear() {
  if (abrindo) {
    abrirDeNovo = true;
    return;
  }
  abrindo = true;
  try {
    do {
      abrirDeNovo = false;
      await abrirTela();
    } while (abrirDeNovo);
  } finally {
    abrindo = false;
  }
}

async function abrirTela() {
  diaDaTela = dataLocal();
  ouvintesDeCriacao = [];
  clearInterval(cronometro);
  aoSalvar = null;
  aoAbrir = null;
  app.onchange = null;
  window.onkeydown = null;
  if (aoRolar) {
    window.removeEventListener('scroll', aoRolar);
    aoRolar = null;
  }
  const p = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  try {
    p.forEach((x, k) => { p[k] = decodeURIComponent(x); });
    if (p.length === 0) {
      await telaInicio();
    } else if (p[0] === 'progresso') {
      await telaProgresso();
    } else if (p[0] === 'revisar') {
      await telaRevisar(p[1]);
    } else if (p[0] === 'resultado') {
      await telaResultado(p[1]);
    } else if (p[0] === 'trilha' && p[2] === 'ler') {
      await telaLeitura(p[1], p[3], p[4]);
    } else if (p[0] === 'trilha' && p[2] === 'projeto') {
      await telaProjeto(p[1], p[3]);
    } else if (p[0] === 'trilha' && p[2] === 'treino') {
      await telaTreino(p[1]);
    } else if (p[0] === 'desafio') {
      await telaDesafio(p[1]);
    } else if (p[0] === 'colega') {
      await telaColega(p[1]);
    } else if (p[0] === 'criacoes') {
      await telaCriacoes();
    } else if (p[0] === 'trilha' && p[2] === 'avaliacao') {
      await telaAvaliacao(p[1], p[3]);
    } else if (p[0] === 'trilha' && p[2] === 'flashcards') {
      await telaFlashcards(p[1], p[3]);
    } else if (p[0] === 'trilha') {
      await telaTrilha(p[1]);
    } else {
      throw new Error('Página não encontrada.');
    }
  } catch (erro) {
    app.innerHTML = `<h1>Não foi possível abrir</h1><p>${esc(erro instanceof URIError ? 'Este endereço está incompleto.' : erro.message)}</p><p><a href="#/">Voltar ao início</a></p>`;
  }
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
  if (aoAbrir) {
    aoAbrir();
  }
}

document.getElementById('tema').onclick = alternarTema;
const pular = document.querySelector('.pular');
if (pular) {
  pular.onclick = (evento) => { evento.preventDefault(); app.focus(); app.scrollIntoView(); };
}
// outra aba salvou: usa o que ela gravou, para uma não apagar o texto da outra
window.addEventListener('storage', (evento) => {
  if (evento.key === CHAVE && evento.newValue && !naoSalvou) {
    Object.assign(estado, JSON.parse(evento.newValue));
    atualizarSelo();
  }
});
// aba que ficou parada no celular: ao voltar, relê o que foi salvo
document.addEventListener('visibilitychange', () => {
  // se a última gravação falhou, a memória é mais nova que o disco
  const salvo = document.visibilityState === 'visible' && !naoSalvou && localStorage.getItem(CHAVE);
  if (salvo) {
    Object.assign(estado, JSON.parse(salvo));
    atualizarSelo();
    // virou o dia com a aba aberta: metas e missões precisam zerar. Aula, treino e prova ficam como estão
    if (diaDaTela !== dataLocal() && /^#?\/?(progresso\/?|trilha\/[^/]+\/?)?$/.test(window.location.hash)) {
      rotear();
    }
  }
});
// ícone na tela do celular e estudo sem internet. O artefato não tem manifesto, então fica de fora
const instalavel = Boolean(document.querySelector('link[rel=manifest]')) && 'serviceWorker' in navigator;
let pedidoDeInstalar = null;
if (instalavel) {
  navigator.serviceWorker.register('sw.js').catch((erro) => console.warn('Sem modo offline.', erro));
  window.addEventListener('beforeinstallprompt', (evento) => {
    evento.preventDefault();
    pedidoDeInstalar = evento;
  });
}
window.addEventListener('hashchange', rotear);
atualizarSelo();
rotear();
