'use strict';

/*
 * Prática dentro da aula: exercícios, criações, treino diário e níveis.
 * Usa as funções de app.js (estado, salvar, registrar, esc…), chamadas só depois que tudo carregou.
 */

const NIVEIS = ['Não começou', 'Começou', 'Praticou', 'Domina'];
const ACERTOS_PARA_DOMINAR = 3;
const VAGAS = /(?<!\p{L})(adequad[oa]s?|corretamente|corret[oa]s?|melhor(?:es)?|bom|boa|bons|boas|direito|etc|normalmente|geralmente|se possível|rápid[oa]s?|fácil|bonit[oa]s?|algumas?|alguns|às vezes|importantes?)(?!\p{L})/giu;
const indices = {};

/* ---------- Leitura do bloco ---------- */

function lerPratica(texto) {
  const p = { tipo: '', id: '', titulo: '', pedido: '', dica: '', antes: '', unidade: '', campos: [], modelos: [], confira: [], vars: [], perguntas: [], grupos: [], itens: [], passos: [] };
  const listas = { modelo: 'modelos', confira: 'confira', passo: 'passos' };
  texto.trim().split(/\r?\n/).forEach((linha) => {
    const m = linha.match(/^(\w+):\s*(.*)$/);
    if (!m) {
      return;
    }
    const [, chave, valor] = m;
    const partes = valor.split('|').map((x) => x.trim());
    if (chave === 'campo') {
      p.campos.push({ rotulo: partes[0], exemplo: partes[1] || '', puxar: partes[2] || '' });
    } else if (chave === 'var') {
      const v = valor.match(/^(\w+)\s*=\s*(\d+)\.\.(\d+)(?:\s+passo\s+(\d+))?$/);
      p.vars.push({ nome: v[1], de: Number(v[2]), ate: Number(v[3]), passo: Number(v[4] || 1) });
    } else if (chave === 'pergunta') {
      p.perguntas.push({ rotulo: partes[0], conta: partes[1], explicacao: partes[2] || '', unidade: partes[3] || '' });
    } else if (chave === 'grupos') {
      p.grupos = partes;
    } else if (chave === 'item') {
      p.itens.push({ texto: partes[0], grupo: partes[1], porque: partes[2] || '' });
    } else if (listas[chave]) {
      p[listas[chave]].push(valor);
    } else {
      p[chave] = valor;
    }
  });
  return p;
}

async function indiceTrilha(t) {
  if (!indices[t.id]) {
    const r = {};
    let falhou = false;
    await Promise.all(t.materiais.map(async (m) => {
      const texto = await buscar(`content/${t.id}/${m.arquivo}`, 'text').catch(() => { falhou = true; return ''; });
      const item = { questoes: [], praticas: [] };
      for (const b of texto.matchAll(/```(questao|pratica)\r?\n([\s\S]*?)```/g)) {
        if (b[1] === 'questao') {
          item.questoes.push(lerQuestao(b[2]));
        } else {
          item.praticas.push(lerPratica(b[2]));
        }
      }
      r[m.id] = item;
    }));
    // sem internet no meio do caminho: não guarda o índice pela metade, tenta de novo na próxima tela
    if (falhou) {
      return r;
    }
    indices[t.id] = r;
  }
  return indices[t.id];
}

/** Criações da página aberta que esperam por outra. app.js esvazia a cada tela. */
let ouvintesDeCriacao = [];

/* ---------- Níveis ---------- */

function situacaoAula(t, m, indice) {
  const chave = `${t.id}/${m.id}`;
  const ex = indice[m.id] || { questoes: [], praticas: [] };
  const testes = ex.questoes.filter((_, k) => estado.inline[`${chave}/${k + 1}`]).length;
  const praticas = ex.praticas.filter((p) => (estado.praticas[`${chave}/${p.id}`] || {}).feita).length;
  const total = ex.questoes.length + ex.praticas.length;
  const feitos = testes + praticas;
  const lido = Boolean(estado.lidos[chave]);
  const retidos = (estado.dominio[chave] || {}).certas || 0;
  // aula completa continua completa, mesmo que ela ganhe exercícios depois
  if (total && feitos === total && !estado.completas[chave]) {
    // quem completou antes de a data existir fica com a data do último exercício, não com a de hoje
    const datas = ex.praticas.map((p) => estado.praticas[`${chave}/${p.id}`].feita).filter((d) => typeof d === 'string').sort();
    const hoje = estado.dias[dataLocal()];
    estado.completas[chave] = (hoje && hoje.pontos) || !datas.length ? dataLocal() : datas[datas.length - 1];
    salvar();
  }
  let nivel = 0;
  if (total && estado.completas[chave]) {
    nivel = retidos >= ACERTOS_PARA_DOMINAR ? 3 : 2;
  } else if (lido || feitos) {
    nivel = 1;
  }
  return { total, feitos, faltam: total - feitos, lido, nivel, retidos };
}

/** O próximo passo de uma habilidade, em uma frase curta. */
function proximoPasso(s) {
  if (!s.total || !s.nivel) {
    return '';
  }
  if (s.faltam) {
    const n = s.faltam === 1 ? '1 exercício' : `${s.faltam} exercícios`;
    return s.nivel === 1 ? `${s.faltam === 1 ? 'Falta' : 'Faltam'} ${n} para chegar a Praticou` : `A aula ganhou ${n} ${s.faltam === 1 ? 'novo' : 'novos'}`;
  }
  return s.nivel === 2 ? `Lembrou no treino: ${s.retidos} de ${ACERTOS_PARA_DOMINAR}` : '';
}

function seloNivel(s) {
  return `<span class="nivel n${s.nivel}"><i></i><i></i><i></i>${!s.total && s.lido ? 'Lido' : NIVEIS[s.nivel]}</span>`;
}

function marcarFeita(chave, extra = {}) {
  iniciarAula(...chave.split('/'));
  const atual = estado.praticas[chave] || {};
  const primeira = !atual.feita;
  estado.praticas[chave] = { ...atual, ...extra, feita: atual.feita || dataLocal() };
  return primeira;
}

/* ---------- Contas ---------- */

function calcular(expressao, vars) {
  const fichas = expressao.match(/\d+(?:\.\d+)?|\w+|[()+\-*/]/g) || [];
  let i = 0;
  const fator = () => {
    const f = fichas[i];
    i += 1;
    if (f === '(') {
      const v = soma();
      i += 1;
      return v;
    }
    if (f === '-') {
      return -fator();
    }
    return /^\d/.test(f) ? Number(f) : vars[f];
  };
  const produto = () => {
    let v = fator();
    while (fichas[i] === '*' || fichas[i] === '/') {
      const op = fichas[i];
      i += 1;
      const w = fator();
      v = op === '*' ? v * w : v / w;
    }
    return v;
  };
  function soma() {
    let v = produto();
    while (fichas[i] === '+' || fichas[i] === '-') {
      const op = fichas[i];
      i += 1;
      const w = produto();
      v = op === '+' ? v + w : v - w;
    }
    return v;
  }
  return Math.round(soma() * 100 + 1e-6) / 100;
}

function numeroBr(valor) {
  const n = Math.round(valor * 1e9) / 1e9; // 0,28 × 100 dá 28,000000000000004 no computador
  return n.toLocaleString('pt-BR', Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** O botão clicado sumiu da tela: leva o foco ao conteúdo novo, para teclado e leitor de tela. */
function focar(alvo) {
  if (!alvo.matches('button, a, input, textarea, summary')) {
    alvo.tabIndex = -1;
  }
  alvo.focus({ preventScroll: true });
}

function lerNumero(texto) {
  let s = texto.replace(/[−–]/g, '-').replace(/[^\d.,-]/g, '');
  if (s.includes(',')) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) {
    s = s.replace(/\./g, '');
  }
  return s && !Number.isNaN(Number(s)) ? Number(s) : null;
}

function montarConta(caixa, p, { rotulo, aoTerminar }) {
  const vars = {};
  p.vars.forEach((v) => { vars[v.nome] = v.de + v.passo * Math.floor(Math.random() * (Math.floor((v.ate - v.de) / v.passo) + 1)); });
  const texto = (s) => esc(s.replace(/\{([^}]+)\}/g, (_, e) => numeroBr(calcular(e, vars))));
  let erros = 0;
  caixa.innerHTML = `<span class="etiqueta">${esc(rotulo)}</span><h4>${esc(p.titulo)}</h4><p>${texto(p.pedido)}</p>
    <form class="conta">${p.perguntas.map((q, k) => `<label>${texto(q.rotulo)}<span class="com-prefixo">${q.unidade || p.unidade ? '' : 'R$ '}<input type="text" inputmode="${calcular(q.conta, vars) < 0 ? 'text' : 'decimal'}" autocomplete="off" data-k="${k}">${esc(q.unidade || p.unidade)}</span></label>`).join('')}
    <button class="principal">Conferir</button></form><div class="retorno" role="status"></div>`;
  const retorno = caixa.querySelector('.retorno');
  const fim = (certo) => {
    caixa.querySelectorAll('input, form button').forEach((x) => { x.disabled = true; });
    retorno.innerHTML = `<p class="expl ${certo ? 'ok' : 'ruim'}"><strong>${certo ? (erros ? 'Agora sim.' : 'Acertou de primeira.') : 'Veja a conta:'}</strong> <span>${p.perguntas.map((q) => texto(q.explicacao || `${q.rotulo}: {${q.conta}}`)).join('<br>')}</span></p>
      <button type="button" class="link" data-outra>Fazer outra com números novos</button>`;
    retorno.querySelector('[data-outra]').onclick = () => { montarConta(caixa, p, { rotulo, aoTerminar }); focar(caixa); };
    aoTerminar(certo, certo && !erros);
  };
  caixa.querySelector('form').onsubmit = (evento) => {
    evento.preventDefault();
    const campos = [...caixa.querySelectorAll('input')];
    const valores = campos.map((c) => lerNumero(c.value));
    if (valores.some((v) => v === null)) {
      retorno.innerHTML = '<p class="aviso">Preencha todos os valores. Pode usar a calculadora.</p>';
      return;
    }
    // dinheiro e números inteiros são exatos; nas outras medidas, aceita arredondar até 1%
    const certos = valores.map((v, k) => {
      const q = p.perguntas[k];
      const alvo = calcular(q.conta, vars);
      const folga = (q.unidade || p.unidade) && !Number.isInteger(alvo) ? Math.max(0.0051, Math.abs(alvo) * 0.01) : 0.011;
      return Math.abs(v - alvo) < folga;
    });
    campos.forEach((c, k) => { c.className = certos[k] ? 'certo' : 'errado'; });
    if (certos.every(Boolean)) {
      fim(true);
      return;
    }
    erros += 1;
    retorno.innerHTML = `<p class="expl ruim"><strong>Ainda não.</strong> <span>${certos.some(Boolean) ? 'O que está em verde já bateu. ' : ''}${texto(p.dica || 'Confira os números e a ordem da conta.')}</span></p>
      ${erros > 1 ? '<button type="button" class="link" data-ver>Ver a conta resolvida</button>' : ''}`;
    const ver = retorno.querySelector('[data-ver]');
    if (ver) {
      ver.onclick = () => fim(false);
    }
  };
}

/* ---------- Classificar e ordenar ---------- */

function montarClassificar(caixa, p, { rotulo, feita, aoTerminar, aoResponder }) {
  let faltam = p.itens.length;
  let deprimeira = 0;
  caixa.innerHTML = `<span class="etiqueta">${esc(rotulo)}</span><h4>${esc(p.titulo)}</h4><p>${esc(p.pedido)}</p>
    <ol class="classificar">${p.itens.map((item, k) => `<li data-k="${k}"><p>${esc(item.texto)}</p><div class="opcoes">${p.grupos.map((g) => `<button type="button" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div><small role="status"></small></li>`).join('')}</ol>
    <div class="retorno" role="status">${feita ? '<p class="aviso">Você já fez este. Pode refazer quando quiser.</p>' : ''}</div>`;
  caixa.querySelectorAll('li').forEach((li) => {
    const k = Number(li.dataset.k);
    const item = p.itens[k];
    let errou = false;
    li.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        const certo = b.dataset.g === item.grupo;
        const nota = li.querySelector('small');
        if (!certo) {
          b.disabled = true;
          b.className = 'errada';
          nota.className = 'ruim';
          nota.textContent = 'Não é este. Tente outro.';
          if (!errou) {
            errou = true;
            aoResponder(k, false);
          }
          return;
        }
        li.querySelectorAll('button').forEach((x) => { x.disabled = true; });
        b.className = 'certa';
        nota.className = '';
        nota.textContent = item.porque;
        if (!errou) {
          deprimeira += 1;
          aoResponder(k, true);
        }
        faltam -= 1;
        if (!faltam) {
          caixa.querySelector('.retorno').innerHTML = `<p class="expl ok"><strong>${deprimeira} de ${p.itens.length} de primeira.</strong></p><button type="button" class="link">Fazer de novo</button>`;
          caixa.querySelector('.retorno button').onclick = () => montarClassificar(caixa, p, { rotulo, aoTerminar, aoResponder });
          aoTerminar(true);
        }
      };
    });
  });
}

function embaralhar(lista) {
  const r = [...lista];
  for (let k = r.length - 1; k > 0; k -= 1) {
    const j = Math.floor(Math.random() * (k + 1));
    [r[k], r[j]] = [r[j], r[k]];
  }
  return r;
}

function montarOrdenar(caixa, p, { rotulo, feita, aoTerminar }) {
  let proximo = 0;
  let erros = 0;
  caixa.innerHTML = `<span class="etiqueta">${esc(rotulo)}</span><h4>${esc(p.titulo)}</h4><p>${esc(p.pedido)}</p>
    <ol class="ordem-certa"></ol><div class="opcoes">${embaralhar(p.passos.map((_, k) => k)).map((k) => `<button type="button" data-k="${k}">${esc(p.passos[k])}</button>`).join('')}</div>
    <div class="retorno" role="status"><p class="aviso">${feita ? 'Você já fez este. Pode refazer quando quiser.' : 'Toque no que vem primeiro.'}</p></div>`;
  const retorno = caixa.querySelector('.retorno');
  caixa.querySelectorAll('[data-k]').forEach((b) => {
    b.onclick = () => {
      // passos com o mesmo texto não existem; a ordem é a do bloco
      if (Number(b.dataset.k) !== proximo) {
        erros += 1;
        retorno.innerHTML = '<p class="ruim">Ainda não é a vez deste. O que precisa acontecer antes?</p>';
        return;
      }
      const li = document.createElement('li');
      li.textContent = p.passos[proximo];
      caixa.querySelector('.ordem-certa').append(li);
      b.remove();
      proximo += 1;
      retorno.innerHTML = proximo < p.passos.length ? '<p class="ok">Certo. E depois?</p>' : `<p class="expl ok"><strong>${erros ? 'Ordem completa.' : 'Tudo certo, sem errar.'}</strong> <span>${esc(p.dica)}</span></p><button type="button" class="link">Fazer de novo</button>`;
      if (proximo === p.passos.length) {
        retorno.querySelector('button').onclick = () => montarOrdenar(caixa, p, { rotulo, aoTerminar });
        aoTerminar(!erros);
      }
    };
  });
}

/* ---------- Criar ---------- */

function medirTexto(campos) {
  const texto = campos.map((c) => c.valor).join('\n');
  return {
    vagas: [...new Set((texto.match(VAGAS) || []).map((x) => x.toLowerCase()))],
    numeros: (texto.match(/\d+(?:[.,]\d+)*/g) || []).length,
    palavras: (texto.match(/\p{L}+/gu) || []).length,
  };
}

function ultimaVersao(chave) {
  const v = (estado.praticas[chave] || {}).versoes;
  return v && v.length ? v[v.length - 1] : null;
}

function textoDaVersao(v) {
  return v.campos.map((c) => (v.campos.length > 1 ? `${c.rotulo}: ${c.valor}` : c.valor)).join('\n');
}

function camposHtml(campos, comRotulo = campos.length > 1) {
  return campos.map((c) => `<p>${comRotulo ? `<b>${esc(c.rotulo)}</b><br>` : ''}${esc(c.valor).replace(/\n/g, '<br>')}</p>`).join('');
}

/** Lado a lado de dois textos da própria pessoa, com o que dá para medir. */
function antesDepoisHtml(antes, depois) {
  const a = medirTexto(antes.campos);
  const d = medirTexto(depois.campos);
  const linha = (nome, x, y) => `<tr><td>${nome}</td><td>${x}</td><td>${y}</td></tr>`;
  return `<table class="medidas"><thead><tr><th></th><th>Antes</th><th>Agora</th></tr></thead><tbody>
      ${linha('Partes respondidas', antes.campos.length, depois.campos.length)}${linha('Palavras vagas', a.vagas.length, d.vagas.length)}${linha('Números e exemplos', a.numeros, d.numeros)}</tbody></table>
    <div class="lado-a-lado"><div><small>Antes · ${esc(formatarData(antes.data))}</small>${camposHtml(antes.campos)}</div>
      <div class="agora"><small>Agora · ${esc(formatarData(depois.data))}</small>${camposHtml(depois.campos)}</div></div>`;
}

async function copiarTexto(texto, botao) {
  const original = botao.textContent;
  try {
    await navigator.clipboard.writeText(texto);
  } catch (erro) {
    const area = document.createElement('textarea');
    area.value = texto;
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  botao.textContent = 'Copiado';
  setTimeout(() => { botao.textContent = original; }, 1800);
}

function montarCriar(caixa, p, t, m, chave) {
  const reg = () => estado.praticas[chave] || {};
  const guardar = (extra) => { estado.praticas[chave] = { ...reg(), ...extra }; salvar(); };

  const editar = () => {
    const rascunho = reg().rascunho || {};
    const ultima = ultimaVersao(chave);
    const valores = p.campos.map((c, k) => {
      if (rascunho[k] !== undefined && (rascunho[k] || !c.puxar)) {
        return { v: rascunho[k] };
      }
      if (ultima && ultima.campos[k]) {
        return { v: ultima.campos[k].valor };
      }
      const origem = c.puxar && ultimaVersao(`${t.id}/${c.puxar}`);
      return origem ? { v: textoDaVersao(origem), puxado: true } : { v: '' };
    });
    caixa.innerHTML = `<span class="etiqueta">Crie agora</span><h4>${esc(p.titulo)}</h4><p>${esc(p.pedido)}</p>
      <form>${p.campos.map((c, k) => `<label class="campo"><b>${esc(c.rotulo)}</b>${valores[k].puxado ? '<small>Trouxemos o que você já criou. Ajuste à vontade.</small>' : ''}
        <textarea rows="${p.campos.length === 1 ? 4 : 2}" data-k="${k}" placeholder="${esc(c.exemplo).replace(/"/g, '&quot;')}">${esc(valores[k].v)}</textarea></label>`).join('')}
      <div class="dicas" role="status"></div>
      <div class="acoes"><button class="principal">${ultima ? 'Guardar nova versão' : p.modelos.length ? 'Pronto, comparar com um exemplo' : 'Guardar'}</button>${ultima ? '<button type="button" data-voltar>Descartar mudanças</button>' : ''}</div></form>`;
    const areas = [...caixa.querySelectorAll('textarea')];
    const ajustar = (a) => { a.style.height = 'auto'; if (a.scrollHeight) { a.style.height = `${a.scrollHeight + 2}px`; } };
    const ler = () => areas.map((a, k) => ({ rotulo: p.campos[k].rotulo, valor: a.value.trim() }));
    const dicas = caixa.querySelector('.dicas');
    const avisar = () => {
      const { vagas } = medirTexto(ler());
      dicas.innerHTML = vagas.length && !p.livre ? `<p class="dica-vaga">Talvez vago: ${vagas.map((x) => `<b>${esc(x)}</b>`).join(', ')}. Dá para trocar por um valor, uma lista ou uma situação?</p>` : '';
    };
    areas.forEach((a, k) => {
      a.oninput = () => {
        ajustar(a);
        avisar();
        // só o campo digitado muda: outra aba pode ter escrito nos outros
        guardar({ rascunho: { ...(reg().rascunho || Object.fromEntries(areas.map((x, n) => [n, x.value]))), [k]: a.value } });
      };
    });
    requestAnimationFrame(() => areas.filter((a) => a.value).forEach(ajustar));
    avisar();
    const voltar = caixa.querySelector('[data-voltar]');
    if (voltar) {
      voltar.onclick = () => {
        if (reg().rascunho && !voltar.dataset.certeza) {
          voltar.dataset.certeza = '1';
          voltar.textContent = 'Descartar mesmo?';
          return;
        }
        guardar({ rascunho: undefined });
        mostrar();
      };
    }
    caixa.querySelector('form').onsubmit = (evento) => {
      evento.preventDefault();
      const campos = ler();
      const curto = campos.findIndex((c) => c.valor.length < 3);
      if (curto >= 0) {
        dicas.innerHTML = `<p class="ruim">Falta escrever: ${esc(campos[curto].rotulo)}. Não precisa ficar perfeito, dá para melhorar depois.</p>`;
        areas[curto].focus();
        return;
      }
      const versoes = [...(reg().versoes || [])];
      const anterior = versoes[versoes.length - 1];
      if (!anterior || textoDaVersao(anterior) !== textoDaVersao({ campos })) {
        versoes.push({ data: dataLocal(), campos, marcados: [] });
        registrar(anterior ? 'versao' : 'criacao');
      }
      marcarFeita(chave, { versoes, rascunho: undefined, tipo: 'criar', titulo: p.titulo, trilha: t.id, modulo: m.id });
      salvar();
      mostrar();
      caixa.tabIndex = -1;
      caixa.focus({ preventScroll: true });
      caixa.scrollIntoView({ behavior: 'smooth', block: 'start' });
      ouvintesDeCriacao.forEach((ouvir) => ouvir(chave));
    };
  };

  const mostrar = () => {
    const { versoes } = reg();
    const v = versoes[versoes.length - 1];
    const antes = p.antes ? ((estado.praticas[`${t.id}/${p.antes}`] || {}).versoes || [])[0] : versoes.length > 1 ? versoes[0] : null;
    caixa.innerHTML = `<span class="etiqueta feito">✓ Criado por você${versoes.length > 1 ? ` · versão ${versoes.length}` : ''}</span><h4>${esc(p.titulo)}</h4>
      ${p.modelos.length ? `<div class="comparar">${v.campos.map((c, k) => `<div class="par"><h5>${esc(c.rotulo)}</h5><div><small>Você</small><p>${esc(c.valor).replace(/\n/g, '<br>')}</p></div><div class="modelo"><small>Uma resposta possível</small><p>${esc(p.modelos[k] || '')}</p></div></div>`).join('')}</div>` : camposHtml(v.campos)}
      ${p.confira.length ? `<fieldset class="confira"><legend>Confira o seu texto</legend>${p.confira.map((c, k) => `<label><input type="checkbox" data-c="${k}" ${v.marcados.includes(k) ? 'checked' : ''}><span>${esc(c)}</span></label>`).join('')}<p class="aviso" data-placar></p></fieldset>` : ''}
      ${antes ? `<details class="evolucao" ${p.antes ? 'open' : ''}><summary>Veja o quanto você evoluiu</summary>${antesDepoisHtml(antes, v)}</details>` : ''}
      <div class="acoes"><button type="button" data-melhorar>Melhorar minha versão</button></div>
      <details class="mais-tarefas"><summary>Pedir revisão ou copiar</summary><div class="acoes"><button type="button" data-colega>Pedir a um colega</button><button type="button" data-ia>Pedir a uma IA</button><button type="button" data-copiar>Copiar o texto</button></div></details>
      <p class="aviso" data-aviso-colega role="status"></p>`;
    const placar = () => {
      const alvo = caixa.querySelector('[data-placar]');
      if (alvo) {
        const n = v.marcados.length;
        alvo.textContent = n === p.confira.length ? 'Tudo conferido. Bom trabalho.' : n ? `${n} de ${p.confira.length}. O que faltou é o que vale melhorar.` : 'Marque só o que o seu texto já tem.';
      }
    };
    caixa.querySelectorAll('[data-c]').forEach((x) => {
      x.onchange = () => {
        const k = Number(x.dataset.c);
        v.marcados = x.checked ? [...v.marcados, k] : v.marcados.filter((y) => y !== k);
        const atual = ultimaVersao(chave);
        if (JSON.stringify(atual.campos) !== JSON.stringify(v.campos)) { // outra aba guardou um texto novo
          mostrar();
          return;
        }
        atual.marcados = v.marcados;
        salvar();
        placar();
      };
    });
    placar();
    caixa.querySelector('[data-melhorar]').onclick = () => { editar(); focar(caixa); };
    caixa.querySelector('[data-colega]').onclick = (e) => {
      copiarTexto(linkParaColega(chave, v), e.currentTarget);
      caixa.querySelector('[data-aviso-colega]').textContent = 'Link copiado. Quem abrir vê este texto, confere os pontos e devolve um comentário. O texto vai dentro do link: não inclua dado de cliente.';
    };
    caixa.querySelector('[data-ia]').onclick = (e) => {
      copiarTexto(pedidoParaIa(p, v), e.currentTarget);
      caixa.querySelector('[data-aviso-colega]').textContent = 'Pedido copiado. Cole na IA que você usa, responda às perguntas e volte para guardar uma versão melhor. Não envie dado de cliente.';
    };
    caixa.querySelector('[data-copiar]').onclick = (e) => copiarTexto(`${p.titulo}\n${textoDaVersao(v)}`, e.currentTarget);
  };

  // outra criação da mesma página pode ser a origem de um campo daqui
  ouvintesDeCriacao.push((criada) => {
    if (!ultimaVersao(chave) && !reg().rascunho && p.campos.some((c) => `${t.id}/${c.puxar}` === criada)) {
      editar();
    }
  });

  if (ultimaVersao(chave) && !reg().rascunho) {
    mostrar();
  } else {
    editar();
  }
}

/* ---------- Na aula ---------- */

function itemComoQuestao(p, k) {
  const alternativas = {};
  p.grupos.forEach((g, i) => { alternativas['ABCDE'[i]] = g; });
  return { enunciado: `${p.titulo} ${p.pedido} “${p.itens[k].texto}”`, alternativas, resposta: 'ABCDE'[p.grupos.indexOf(p.itens[k].grupo)], explicacao: p.itens[k].porque };
}

function renderizarPraticas(raiz, t, m) {
  raiz.querySelectorAll('code.language-pratica').forEach((codigo) => {
    const p = lerPratica(codigo.textContent);
    const chave = `${t.id}/${m.id}/${p.id}`;
    const caixa = document.createElement('section');
    caixa.className = `pratica ${p.tipo}`;
    caixa.id = `pratica-${p.id}`;
    const feita = (estado.praticas[chave] || {}).feita;
    const aoTerminar = (certo, deprimeira) => {
      const primeira = marcarFeita(chave, { tipo: p.tipo, titulo: p.titulo, trilha: t.id, modulo: m.id });
      if (primeira || certo) {
        registrar('pratica');
      }
      if (p.tipo === 'conta') {
        registrarTopico(t.id, m.id, Boolean(deprimeira));
      }
      salvar();
    };
    if (p.tipo === 'criar') {
      montarCriar(caixa, p, t, m, chave);
    } else if (p.tipo === 'conta') {
      montarConta(caixa, p, { rotulo: feita ? 'Faça a conta · já feita' : 'Faça a conta', aoTerminar });
    } else if (p.tipo === 'ordenar') {
      montarOrdenar(caixa, p, { rotulo: 'Coloque em ordem', feita, aoTerminar });
    } else {
      montarClassificar(caixa, p, {
        rotulo: 'Decida', feita, aoTerminar,
        aoResponder: (k, certo) => {
          registrarTopico(t.id, m.id, certo);
          if (!certo) {
            guardarErro(`inline/${chave}-${k}`, { trilha: t.id, modulo: m.id, origem: m.titulo, ...itemComoQuestao(p, k) });
          } else {
            delete estado.erros[`inline/${chave}-${k}`];
          }
          salvar();
        },
      });
    }
    codigo.closest('pre').replaceWith(caixa);
  });
}

function passosDaAula(t, m, indice) {
  const ex = indice[m.id];
  const chave = `${t.id}/${m.id}`;
  return [
    ...ex.questoes.map((_, k) => Boolean(estado.inline[`${chave}/${k + 1}`])),
    ...ex.praticas.map((p) => Boolean((estado.praticas[`${chave}/${p.id}`] || {}).feita)),
  ];
}

/* ---------- Treino de 5 minutos ---------- */

function misturarAlternativas(q) {
  const pares = embaralhar(Object.entries(q.alternativas));
  const alternativas = {};
  let resposta = '';
  pares.forEach(([letra, texto], k) => {
    alternativas['ABCDE'[k]] = texto;
    if (letra === q.resposta) {
      resposta = 'ABCDE'[k];
    }
  });
  return { ...q, alternativas, resposta };
}

/** Tudo que uma aula tem para treinar: perguntas, contas e cada item de classificar. */
function itensDaAula(t, m, indice) {
  const chave = `${t.id}/${m.id}`;
  const itens = [];
  indice[m.id].questoes.forEach((q, k) => itens.push({ m, tipo: 'questao', chave: `inline/${chave}/${k + 1}`, q, feito: Boolean(estado.inline[`${chave}/${k + 1}`]) }));
  indice[m.id].praticas.forEach((p) => {
    const feito = Boolean((estado.praticas[`${chave}/${p.id}`] || {}).feita);
    if (p.tipo === 'conta') {
      itens.push({ m, tipo: 'conta', chave: `inline/${chave}/${p.id}`, p, feito });
    } else if (p.tipo === 'classificar') {
      p.itens.forEach((_, k) => itens.push({ m, tipo: 'questao', chave: `inline/${chave}/${p.id}-${k}`, q: itemComoQuestao(p, k), feito }));
    }
  });
  return itens;
}

/** Com menos que isso, o treino só repetiria a pergunta que a pessoa acabou de responder. */
const MINIMO_DO_TREINO = 3;

async function itensDeTreino(t, quantos = 6) {
  const indice = await indiceTrilha(t);
  const baldes = [];
  t.materiais.forEach((m) => {
    const chave = `${t.id}/${m.id}`;
    const s = situacaoAula(t, m, indice);
    if (!s.nivel || !s.total) {
      return;
    }
    // aula pela metade: só entra o que a pessoa já praticou, nunca o que ela ainda não leu
    const itens = itensDaAula(t, m, indice).filter((x) => x.feito || s.lido || s.nivel >= 2);
    const prioridade = (x) => (estado.erros[x.chave] ? 0 : 1);
    baldes.push({ ordem: s.retidos + Math.random(), itens: embaralhar(itens).sort((a, b) => prioridade(a) - prioridade(b)) });
  });
  baldes.sort((a, b) => a.ordem - b.ordem);
  const escolhidos = [];
  while (escolhidos.length < quantos && baldes.some((b) => b.itens.length)) {
    baldes.forEach((b) => {
      if (b.itens.length && escolhidos.length < quantos) {
        escolhidos.push(b.itens.shift());
      }
    });
  }
  return escolhidos;
}

async function telaTreino(id, desafio) {
  marcarNav('inicio');
  const t = await trilhaPorId(id);
  let itens;
  if (desafio) {
    const indiceDesafio = await indiceTrilha(t);
    const todos = t.materiais.flatMap((m) => itensDaAula(t, m, indiceDesafio));
    itens = desafio.itens.map((c) => todos.find((x) => x.chave === c)).filter(Boolean);
    if (!itens.length) {
      throw new Error('Este desafio mudou de lugar. Peça um link novo.');
    }
  } else {
    itens = await itensDeTreino(t);
  }
  const cor = esc(t.cor || 'azul');
  const voltar = `<a class="voltar" href="#/trilha/${esc(id)}">← ${esc(t.titulo)}</a>`;
  if (!itens.length) {
    app.innerHTML = `${voltar}<h1>Treino de 5 minutos</h1><p class="sub">O treino mistura exercícios que você já fez com os das aulas que você terminou. Faça a primeira aula e ele aparece aqui.</p>
      <p><a class="botao principal" href="#/trilha/${esc(id)}">Escolher uma aula</a></p>`;
    return;
  }
  const antes = {};
  const indice = await indiceTrilha(t);
  itens.forEach(({ m }) => { antes[m.id] = situacaoAula(t, m, indice).nivel; });
  const resultado = [];
  let i = 0;
  let certeza = '';
  const responder = (item, certo) => {
    const chave = `${id}/${item.m.id}`;
    const d = estado.dominio[chave] || { certas: 0 };
    // só conta como "lembrou" se a primeira vez foi em outro dia
    const inicio = estado.inicioAula[chave];
    // a primeira resposta do dia sobre cada aula é a que mostra se a pessoa lembrou
    if (inicio && inicio < dataLocal() && d.dia !== dataLocal()) {
      d.certas = Math.max(0, d.certas + (certo ? 1 : -1));
      d.dia = dataLocal();
    }
    estado.dominio[chave] = d;
    registrarTopico(id, item.m.id, certo);
    registrar(item.tipo === 'conta' ? 'pratica' : 'questao');
    if (certo) {
      delete estado.erros[item.chave];
    } else if (item.tipo === 'questao') {
      guardarErro(item.chave, { trilha: id, modulo: item.m.id, origem: item.m.titulo, ...item.q });
    }
    resultado.push({ item, certo, certeza });
    app.querySelectorAll('[data-certeza]').forEach((b) => { b.disabled = true; });
    salvar();
    const seguir = document.getElementById('seguir');
    seguir.hidden = false;
    seguir.focus({ preventScroll: true });
  };
  const desenhar = () => {
    if (i >= itens.length) {
      const certas = resultado.filter((r) => r.certo).length;
      const dia = diaDeHoje();
      dia.treinos = (dia.treinos || 0) + 1;
      estado.treinos.push({ data: dataLocal(), trilha: id, certas, de: itens.length });
      salvar();
      const anteriores = estado.treinos.filter((x) => x.trilha === id).slice(-6);
      const errados = [...new Map(resultado.filter((r) => !r.certo).map((r) => [r.item.m.id, r.item.m])).values()];
      const subiram = itens.map((x) => x.m).filter((m, k, l) => l.indexOf(m) === k && situacaoAula(t, m, indice).nivel > antes[m.id]);
      const placar = desafio ? `<div class="numeros"><div class="numero"><b>${certas}/${itens.length}</b><span>você</span></div><div class="numero"><b>${desafio.certas}/${desafio.itens.length}</b><span>${esc(desafio.nome || 'seu colega')}</span></div></div>${itens.length < desafio.itens.length ? '<p class="aviso">Algumas perguntas do desafio mudaram depois que o link foi criado. Compare só por alto.</p>' : ''}` : '';
      app.innerHTML = `${voltar}<div class="cartas cor-${cor}"><h1>${desafio ? 'Desafio feito' : 'Treino feito'}</h1>${placar}
        <p class="sub">Você acertou ${certas} de ${itens.length}. ${certas === itens.length ? 'Está fixando bem.' : 'Errar aqui é bom: mostra o que rever.'}</p>
        ${certezaHtml(resultado)}
        ${subiram.map((m) => `<p class="selo ok">Agora você domina: ${esc(subtituloModulo(m.titulo))}</p>`).join('')}
        ${anteriores.length > 1 ? `<h2>Seus últimos treinos</h2><div class="barras-treino">${anteriores.map((x) => `<div><i style="height:${Math.max(6, Math.round((x.certas / x.de) * 100))}%"></i><b>${x.certas}/${x.de}</b></div>`).join('')}</div>` : ''}
        ${errados.length ? `<h2>Vale rever</h2><div class="tarefas">${errados.map((m) => `<a class="tarefa" href="#/trilha/${esc(id)}/ler/${esc(m.id)}"><b>${esc(numeroModulo(m.titulo))}</b><span>${esc(subtituloModulo(m.titulo))}</span></a>`).join('')}</div>` : ''}
        <div class="acoes"><button class="principal" id="outro">Mais um treino</button><button id="desafiar">${desafio ? 'Copiar meu resultado' : 'Desafiar meu colega'}</button><a class="botao" href="#/trilha/${esc(id)}">Voltar ao curso</a></div><p class="aviso" id="aviso-desafio" role="status"></p></div>`;
      document.getElementById('desafiar').onclick = (e) => {
        copiarTexto(desafio ? `Fiz o seu desafio de ${t.titulo}: acertei ${certas} de ${itens.length}. Você acertou ${desafio.certas} de ${desafio.itens.length}. ${errados.length ? `Quero rever: ${errados.map((m) => subtituloModulo(m.titulo)).join(', ')}.` : 'Qual o próximo?'}`
          : enderecoDoHub(`desafio/${paraCodigo({ n: estado.nome, t: id, i: itens.map((x) => x.chave), c: certas })}`), e.currentTarget);
        document.getElementById('aviso-desafio').textContent = desafio ? 'Resultado copiado. Cole na conversa com quem desafiou.' : 'Link copiado. Quem abrir responde às mesmas perguntas e vê o seu placar no fim.';
      };
      document.getElementById('outro').onclick = () => telaTreino(id);
      return;
    }
    const item = itens[i];
    app.innerHTML = `${voltar}<div class="cartas cor-${cor}"><div class="meta"><span>${desafio ? `Desafio de ${esc(desafio.nome || 'um colega')}` : 'Treino'} · ${i + 1} de ${itens.length}</span><span>${esc(subtituloModulo(item.m.titulo))}</span></div>
      ${barra(Math.round((i / itens.length) * 100))}
      <div class="certeza" role="group" aria-label="Antes de responder, diga se você tem certeza"><span>Antes de responder:</span><button type="button" data-certeza="sim" aria-pressed="false">Tenho certeza</button><button type="button" data-certeza="nao" aria-pressed="false">Estou em dúvida</button></div>
      <div class="questao-inline" id="caixa"></div>
      <div class="acoes"><button class="principal" id="seguir" hidden>${i + 1 < itens.length ? 'Próxima →' : 'Ver resultado'}</button></div></div>`;
    certeza = '';
    app.querySelectorAll('[data-certeza]').forEach((b) => {
      b.onclick = () => {
        certeza = b.dataset.certeza;
        app.querySelectorAll('[data-certeza]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      };
    });
    const caixa = document.getElementById('caixa');
    if (item.tipo === 'conta') {
      caixa.className = 'pratica conta';
      let contou = false;
      montarConta(caixa, item.p, { rotulo: 'Números novos', aoTerminar: (certo, deprimeira) => { if (!contou) { contou = true; responder(item, Boolean(deprimeira)); } } });
    } else {
      questaoInterativa(caixa, misturarAlternativas(item.q), { rotulo: 'Sem olhar a aula', aoResponder: (_, certo) => responder(item, certo) });
    }
    document.getElementById('seguir').onclick = () => { i += 1; desenhar(); window.scrollTo(0, 0); focar(document.getElementById('caixa') || app); };
  };
  desenhar();
}

/* ---------- Minhas criações ---------- */

function criacoes(trilhaId) {
  return Object.entries(estado.praticas)
    .filter(([, x]) => x.versoes && x.versoes.length && (!trilhaId || x.trilha === trilhaId))
    .map(([chave, x]) => ({ chave, ...x, ultima: x.versoes[x.versoes.length - 1] }));
}

async function telaCriacoes() {
  marcarNav('criacoes');
  const cat = await catalogo();
  const lista = criacoes();
  if (!lista.length) {
    const t = cat.trilhas.find((x) => x.id === 'analista-reforma') || cat.trilhas.find((x) => x.praticas);
    app.innerHTML = `<h1>Minhas criações</h1><p class="sub">Tudo que você escrever nos exercícios "Crie agora" fica guardado aqui: regras, critérios, tarefas completas. É a prova do que você já sabe fazer.</p>
      ${t ? `<p><a class="botao principal" href="#/trilha/${esc(t.id)}/ler/${esc(t.materiais[0].id)}">Criar a primeira</a></p>` : ''}${galeriaHtml(cat)}`;
    return;
  }
  const grupos = cat.trilhas.map((t) => ({ t, itens: t.materiais.flatMap((m) => lista.filter((x) => x.trilha === t.id && x.modulo === m.id).map((x) => ({ ...x, m }))) })).filter((g) => g.itens.length);
  // a trilha em que a pessoa criou por último vem primeiro e já aberta
  const recente = (g) => g.itens.reduce((d, x) => (x.ultima.data > d ? x.ultima.data : d), '') + (estado.ultima && estado.ultima.trilha === g.t.id ? '~' : '');
  grupos.sort((a, b) => (recente(b) > recente(a) ? 1 : -1));
  app.innerHTML = `<h1>Minhas criações</h1>
    <p class="sub">${lista.length} ${lista.length === 1 ? 'coisa que você criou' : 'coisas que você criou'}. Volte aqui para melhorar uma versão ou mostrar para alguém.</p>
    <div class="acoes"><button id="copiar-tudo">Copiar tudo</button><button id="baixar-tudo">Baixar em um arquivo</button></div>
    ${grupos.map(({ t, itens }, k) => `<details class="grupo-criacoes" ${k ? '' : 'open'}><summary><h2>${esc(t.titulo)}</h2><small>${itens.length} ${itens.length === 1 ? 'criação' : 'criações'}</small></summary><div class="criacoes cor-${esc(t.cor)}">${itens.map((x) => `<article class="criacao">
      <span class="etiqueta">${esc(subtituloModulo(x.m.titulo))}</span><h3>${esc(x.titulo)}</h3>${camposHtml(x.ultima.campos.slice(0, 1), x.ultima.campos.length > 1)}
      ${x.ultima.campos.length > 1 ? `<details><summary>Ver tudo</summary>${camposHtml(x.ultima.campos.slice(1), true)}</details>` : ''}
      ${x.versoes.length > 1 ? `<details><summary>Primeira e última versão</summary>${antesDepoisHtml(x.versoes[0], x.ultima)}</details>` : ''}
      <div class="meta"><span>${esc(formatarData(x.ultima.data))} · ${x.versoes.length} ${x.versoes.length === 1 ? 'versão' : 'versões'}</span><a href="#/trilha/${esc(t.id)}/ler/${esc(x.m.id)}/${esc(x.chave.split('/')[2])}">Abrir e melhorar</a></div></article>`).join('')}</div></details>`).join('')}${galeriaHtml(cat)}`;
  const tudo = grupos.map(({ t, itens }) => `# ${t.titulo}\n\n${itens.map((x) => `## ${x.titulo}\n\n${x.ultima.campos.map((c) => `**${c.rotulo}**\n\n${c.valor}`).join('\n\n')}`).join('\n\n')}`).join('\n\n');
  document.getElementById('copiar-tudo').onclick = (e) => copiarTexto(tudo, e.currentTarget);
  document.getElementById('baixar-tudo').onclick = () => baixarArquivo('minhas-criacoes.md', tudo, 'text/markdown');
}

/* ---------- Desenhe de memória ---------- */

const QUADRO = { w: 340, h: 260, pontos: 2500 };

/** Cada traço é [x, y, x, y…] em números inteiros: ocupa pouco e muda de cor com o tema. */
function caminhoDoTraco(traco) {
  const n = traco.map((v) => Math.round(Number(v)) || 0);
  const pontos = [];
  for (let k = 0; k + 1 < n.length; k += 2) {
    pontos.push(`${n[k]} ${n[k + 1]}`);
  }
  // um toque só vira um ponto
  return `M${pontos[0] || '0 0'}L${(pontos.length > 1 ? pontos.slice(1) : pontos).join('L') || '0 0'}`;
}

function rabiscoSvg(tracos, rotulo) {
  return `<svg class="folha" viewBox="0 0 ${QUADRO.w} ${QUADRO.h}" role="img" aria-label="${esc(rotulo)}">${tracos.map((x) => `<path d="${caminhoDoTraco(x)}"/>`).join('')}</svg>`;
}

function meusRabiscosHtml(d) {
  const mudou = JSON.stringify(d.primeiro.tracos) !== JSON.stringify(d.ultimo.tracos);
  return `<div class="rabiscos-lado">${mudou ? `<div><small>Primeiro, ${esc(formatarData(d.primeiro.data))}</small>${rabiscoSvg(d.primeiro.tracos, 'Seu primeiro desenho')}</div>` : ''}
    <div><small>${mudou ? 'Último' : 'Seu desenho'}, ${esc(formatarData(d.ultimo.data))}</small>${rabiscoSvg(d.ultimo.tracos, 'Seu último desenho')}</div></div>`;
}

/** Vira imagem para o amigo adivinhar de que aula é: compartilha no celular, baixa no computador. */
async function mandarRabisco(tracos, botao) {
  const escala = 3;
  const tela = document.createElement('canvas');
  tela.width = QUADRO.w * escala;
  tela.height = (QUADRO.h + 40) * escala;
  const c = tela.getContext('2d');
  c.scale(escala, escala);
  c.fillStyle = '#fff';
  c.fillRect(0, 0, QUADRO.w, QUADRO.h + 40);
  c.fillStyle = '#1d2125';
  c.font = '600 17px sans-serif';
  c.textAlign = 'center';
  c.fillText('O que eu desenhei?', QUADRO.w / 2, 27);
  c.translate(0, 40);
  c.strokeStyle = '#1d2125';
  c.lineWidth = 3;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  tracos.forEach((x) => c.stroke(new Path2D(caminhoDoTraco(x))));
  const imagem = await new Promise((ok) => { tela.toBlob(ok, 'image/png'); });
  const arquivo = new File([imagem], 'adivinhe-o-desenho.png', { type: 'image/png' });
  if (navigator.maxTouchPoints && navigator.canShare && navigator.canShare({ files: [arquivo] })) {
    try {
      await navigator.share({ files: [arquivo] });
      return;
    } catch (erro) {
      if (erro.name === 'AbortError') {
        return;
      }
    }
  }
  baixarArquivo(arquivo.name, imagem, 'image/png');
  botao.textContent = 'Imagem baixada. Mande para seu amigo';
}

/** Traços ainda não guardados: trocar de aula, recarregar ou sair do navegador não apaga o desenho. */
const folhasAbertas = {};
try {
  Object.entries(JSON.parse(sessionStorage.getItem('hub-estudos:folhas') || '{}')).forEach(([chave, tracos]) => {
    if (Array.isArray(tracos) && tracos.every(Array.isArray)) {
      folhasAbertas[chave] = tracos;
    }
  });
} catch (erro) { /* sem acesso à memória da aba: a folha só vale até recarregar */ }
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    try {
      sessionStorage.setItem('hub-estudos:folhas', JSON.stringify(folhasAbertas));
    } catch (erro) { /* idem */ }
  }
});

/** Depois de cada desenho da aula: esconder, desenhar o que lembra e comparar. É opcional e não conta nos passos da aula. */
function prepararRabiscos(artigo, t, m, abrir) {
  artigo.querySelectorAll('figure.desenho').forEach((figura, k) => {
    const chave = `${t.id}/${m.id}/${k}`;
    const area = document.createElement('div');
    area.className = 'rabisco';
    area.id = `pratica-desenho-${k}`;
    figura.append(area);
    const convite = () => {
      figura.classList.remove('rabiscando');
      const meu = estado.desenhos[chave];
      area.innerHTML = `${meu ? `<details><summary>Ver o que você desenhou</summary>${meusRabiscosHtml(meu)}<button type="button" class="link" data-mandar>Mandar para um amigo adivinhar</button></details>` : ''}
        <button type="button" class="link" data-abrir>${meu ? 'Desenhar de novo, de memória' : 'Desenhe de memória'}</button>`;
      area.querySelector('[data-abrir]').onclick = () => desenhar(true);
      if (meu) {
        area.querySelector('[data-mandar]').onclick = (e) => mandarRabisco(meu.ultimo.tracos, e.currentTarget);
      }
    };
    const desenhar = (clicou) => {
      folhasAbertas[chave] = folhasAbertas[chave] || [];
      const tracos = folhasAbertas[chave];
      let total = tracos.reduce((s, x) => s + x.length / 2, 0);
      let dedo = null;
      figura.classList.add('rabiscando');
      area.innerHTML = `<p><strong>O desenho sumiu. Refaça do seu jeito.</strong><small>Use o dedo ou o mouse. Pode ficar feio: o que ajuda é puxar da memória.</small></p>
        <svg class="folha" viewBox="0 0 ${QUADRO.w} ${QUADRO.h}" role="img" aria-label="Folha em branco para desenhar"></svg>
        <p class="aviso" role="status"></p>
        <div class="acoes"><button type="button" class="principal" data-comparar disabled>Comparar</button><button type="button" data-desfazer disabled>Desfazer</button><button type="button" class="link" data-sair>Voltar</button></div>`;
      const folha = area.querySelector('svg');
      const botoes = () => ['comparar', 'desfazer'].forEach((b) => { area.querySelector(`[data-${b}]`).disabled = !tracos.length; });
      folha.innerHTML = tracos.map((x) => `<path d="${caminhoDoTraco(x)}"/>`).join('');
      botoes();
      const ponto = (e) => {
        const r = folha.getBoundingClientRect();
        const limite = (v, max) => Math.max(0, Math.min(max, Math.round(v)));
        return [limite(((e.clientX - r.left) / r.width) * QUADRO.w, QUADRO.w), limite(((e.clientY - r.top) / r.height) * QUADRO.h, QUADRO.h)];
      };
      folha.onpointerdown = (e) => {
        if (dedo !== null || e.button > 0) {
          return;
        }
        if (total >= QUADRO.pontos) {
          area.querySelector('.aviso').textContent = 'A folha encheu. Compare agora ou desfaça um traço.';
          return;
        }
        e.preventDefault();
        dedo = e.pointerId;
        folha.setPointerCapture(dedo);
        tracos.push(ponto(e));
        total += 1;
        folha.insertAdjacentHTML('beforeend', `<path d="${caminhoDoTraco(tracos[tracos.length - 1])}"/>`);
        botoes();
      };
      folha.onpointermove = (e) => {
        const traco = tracos[tracos.length - 1];
        if (e.pointerId !== dedo || total >= QUADRO.pontos) {
          return;
        }
        const [x, y] = ponto(e);
        if (Math.hypot(x - traco[traco.length - 2], y - traco[traco.length - 1]) < 3) {
          return;
        }
        traco.push(x, y);
        total += 1;
        folha.lastElementChild.setAttribute('d', caminhoDoTraco(traco));
      };
      folha.onpointerup = (e) => { dedo = e.pointerId === dedo ? null : dedo; };
      folha.onpointercancel = folha.onpointerup;
      area.querySelector('[data-desfazer]').onclick = () => {
        dedo = null;
        total -= tracos.pop().length / 2;
        folha.lastElementChild.remove();
        area.querySelector('.aviso').textContent = '';
        botoes();
      };
      area.querySelector('[data-sair]').onclick = () => {
        delete folhasAbertas[chave];
        convite();
        focar(area.querySelector('[data-abrir]'));
      };
      area.querySelector('[data-comparar]').onclick = () => comparar(tracos);
      if (clicou) {
        figura.scrollIntoView({ block: 'nearest' });
        focar(area.querySelector('strong'));
      }
    };
    const comparar = (tracos) => {
      figura.classList.remove('rabiscando');
      area.innerHTML = `<p><strong>O que faltou no seu?</strong><small>Olhe os dois. Achar a falta é o que faz lembrar da próxima vez.</small></p>${rabiscoSvg(tracos, 'O que você acabou de desenhar')}
        <div class="acoes"><button type="button" class="principal" data-guardar>Guardar o meu</button><button type="button" data-outro>Tentar de novo</button></div>`;
      area.querySelector('[data-outro]').onclick = () => {
        delete folhasAbertas[chave];
        desenhar(true);
      };
      area.querySelector('[data-guardar]').onclick = () => {
        const agora = { data: dataLocal(), tracos };
        const antes = estado.desenhos[chave];
        // refazer dias depois vale; repetir na hora, não
        const depois = antes && antes.ultimo.data <= somarDias(agora.data, -3);
        delete folhasAbertas[chave];
        estado.desenhos[chave] = { primeiro: antes ? antes.primeiro : agora, ultimo: agora, vezes: antes ? antes.vezes + (depois ? 1 : 0) : 1 };
        if (!antes || depois) {
          registrar('pratica');
        }
        salvar();
        convite();
        area.querySelector('details').open = true;
        focar(area.querySelector('summary'));
      };
      figura.scrollIntoView({ block: 'start' });
      focar(area.querySelector('strong'));
    };
    convite();
    // veio do lembrete: a folha abre antes de a pessoa rever o desenho
    if (abrir === `desenho-${k}` || (folhasAbertas[chave] || []).length) {
      desenhar();
    }
  });
}

/** O desenho mais atrasado do curso. Volta em 3, 7 e 16 dias; depois de quatro vezes, já ficou. */
function desenhoParaRefazer(t) {
  const hoje = dataLocal();
  return Object.entries(estado.desenhos).map(([chave, d]) => {
    const [trilha, modulo, k] = chave.split('/');
    return { trilha, k, m: t.materiais.find((x) => x.id === modulo), vezes: d.vezes, volta: d.vezes < 4 ? somarDias(d.ultimo.data, [3, 7, 16][d.vezes - 1] || 16) : '' };
  }).filter((x) => x.trilha === t.id && x.m && x.volta && x.volta <= hoje).sort((a, b) => (a.volta < b.volta ? -1 : 1))[0];
}

/** Galeria em Criações, na ordem do curso. */
function galeriaHtml(cat) {
  const itens = cat.trilhas.flatMap((t) => t.materiais.flatMap((m) => Object.entries(estado.desenhos)
    .filter(([chave]) => chave.startsWith(`${t.id}/${m.id}/`))
    .map(([, d]) => ({ t, m, d }))));
  return itens.length ? `<section class="galeria"><h2>Meus desenhos</h2><p class="sub">Feitos de memória. Abra a aula para refazer e comparar.</p><div>${itens.map(({ t, m, d }) => `<a href="#/trilha/${esc(t.id)}/ler/${esc(m.id)}">${rabiscoSvg(d.ultimo.tracos, `Seu desenho da aula ${subtituloModulo(m.titulo)}`)}<b>${esc(subtituloModulo(m.titulo))}</b><small>${esc(formatarData(d.ultimo.data))}${d.vezes > 1 ? ` · ${Number(d.vezes)} vezes` : ''}</small></a>`).join('')}</div></section>` : '';
}

/* ---------- Evolução ---------- */

/** Soma de 7 dias. `recuo` 7 é a semana anterior. */
function resumoDaSemana(recuo = 0) {
  const hoje = dataLocal();
  const r = { dias: 0, exercicios: 0, criacoes: 0 };
  for (let k = 0; k < 7; k += 1) {
    const d = estado.dias[somarDias(hoje, -k - recuo)];
    if (d && d.pontos) {
      r.dias += 1;
      r.exercicios += exerciciosDoDia(d);
      r.criacoes += d.criacoes || 0;
    }
  }
  return r;
}

/** Criar também é exercício: a conta é a mesma em todas as telas. */
function exerciciosDoDia(d) {
  return (d.questoes || 0) + (d.praticas || 0) + (d.criacoes || 0);
}

function missoes() {
  const d = estado.dias[dataLocal()] || {};
  const exercicios = exerciciosDoDia(d);
  return [
    { feito: exercicios >= 3, texto: 'Responder 3 exercícios', placar: `${Math.min(3, exercicios)}/3` },
    { feito: Boolean((d.criacoes || 0) + (d.versoes || 0)), texto: 'Criar ou melhorar 1 coisa', placar: '0/1' },
    { feito: Boolean(d.treinos || d.cartas >= 5), texto: 'Fazer 1 treino ou rever 5 cartões', placar: '0/1' },
  ];
}

function missoesHtml() {
  const lista = missoes();
  const feitas = lista.filter((x) => x.feito).length;
  return `<div class="missoes"><h2>Missões de hoje <small>${feitas} de 3</small></h2><ul>${lista.map((x) => `<li class="${x.feito ? 'feito' : ''}"><i>${x.feito ? '✓' : ''}</i><span>${x.texto}</span><small>${x.feito ? 'feito' : x.placar}</small></li>`).join('')}</ul>
    <p class="aviso">${feitas === 3 ? 'Tudo feito por hoje. Descansar também ajuda a fixar.' : 'Pouco tempo? Um exercício já mantém a sua sequência.'}</p></div>`;
}

/** Total de exercícios somado dia a dia, do primeiro dia até hoje. */
function somaPorDia() {
  const primeiro = Object.keys(estado.dias).filter((d) => exerciciosDoDia(estado.dias[d])).sort()[0];
  const pontos = [];
  let soma = 0;
  for (let d = primeiro; d && d <= dataLocal(); d = somarDias(d, 1)) {
    const hoje = exerciciosDoDia(estado.dias[d] || {});
    soma += hoje;
    pontos.push({ d, hoje, soma });
  }
  return pontos;
}

/** Abre a Evolução: o que a pessoa já sabe fazer e a linha que só sobe. */
function subidaHtml(praticadas) {
  const pontos = somaPorDia();
  if (!pontos.length) {
    return '';
  }
  const fim = pontos[pontos.length - 1];
  const dias = pontos.length;
  const tempo = dias === 1 ? 'Hoje' : dias < 14 ? `Em ${dias} dias` : `Em ${Math.floor(dias / 7)} semanas`;
  const feitos = `${fim.soma} ${fim.soma === 1 ? 'exercício' : 'exercícios'}`;
  const frase = praticadas ? `${tempo}, você praticou ${praticadas} ${praticadas === 1 ? 'habilidade nova' : 'habilidades novas'}.` : `${tempo}, você já fez ${feitos}.`;
  if (dias < 3) {
    return `<section class="subida"><p><b>${frase}</b></p></section>`;
  }
  const [w, h, topo] = [340, 120, 24];
  const x = (k) => 6 + (k / (dias - 1)) * (w - 14);
  const y = (n) => h - (n / fim.soma) * (h - topo);
  const linha = pontos.map((p, k) => (k ? `H${x(k).toFixed(1)}V${y(p.soma).toFixed(1)}` : `M${x(0)} ${h}V${y(p.soma).toFixed(1)}`)).join('');
  return `<section class="subida"><p><b>${frase}</b></p>
    <svg viewBox="0 0 ${w} ${h + 24}" role="img" aria-label="Exercícios somados: de 0 em ${esc(formatarData(pontos[0].d))} a ${fim.soma} hoje.">
      <path class="area" d="${linha}V${h}Z"/><path class="base" d="M0 ${h}H${w}"/><path class="linha" d="${linha}"/>
      <path class="mira" d=""/><circle cx="${x(dias - 1)}" cy="${y(fim.soma)}" r="5"/>
      <text x="${w}" y="13" text-anchor="end" class="total">${feitos}</text>
      <text x="0" y="${h + 18}">${esc(formatarData(pontos[0].d))}</text><text x="${w}" y="${h + 18}" text-anchor="end">hoje</text></svg>
    <small class="dia-da-subida" data-padrao="Cada degrau é um dia em que você praticou.">Cada degrau é um dia em que você praticou.</small></section>`;
}

/** Passar o dedo ou o mouse mostra o dia. */
function ligarSubida() {
  const svg = document.querySelector('.subida svg');
  if (!svg) {
    return;
  }
  const pontos = somaPorDia();
  const legenda = document.querySelector('.dia-da-subida');
  const [mira, bola] = [svg.querySelector('.mira'), svg.querySelector('circle')];
  const [cx, cy] = [bola.getAttribute('cx'), bola.getAttribute('cy')];
  svg.onpointermove = svg.onpointerdown = (e) => {
    const r = svg.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 340;
    const k = Math.max(0, Math.min(pontos.length - 1, Math.round(((px - 6) / 326) * (pontos.length - 1))));
    const p = pontos[k];
    const mx = 6 + (k / (pontos.length - 1)) * 326;
    mira.setAttribute('d', `M${mx} 24V120`);
    bola.setAttribute('cx', mx);
    bola.setAttribute('cy', 120 - (p.soma / pontos[pontos.length - 1].soma) * 96);
    legenda.textContent = `${formatarData(p.d)}: ${p.hoje ? `+${p.hoje}` : 'folga'} · total ${p.soma}`;
  };
  svg.onpointerleave = () => {
    mira.setAttribute('d', '');
    bola.setAttribute('cx', cx);
    bola.setAttribute('cy', cy);
    legenda.textContent = legenda.dataset.padrao;
  };
}

async function evolucaoHtml(t) {
  const indice = await indiceTrilha(t);
  const aulas = t.materiais.filter((m) => m.id.startsWith('modulo')).map((m) => ({ m, s: situacaoAula(t, m, indice) }));
  const conta = (n) => aulas.filter((x) => x.s.nivel >= n).length;
  const linha = ({ m, s }) => `<li class="n${s.nivel}"><a href="#/trilha/${esc(t.id)}/ler/${esc(m.id)}">${esc(m.habilidade || subtituloModulo(m.titulo))}${proximoPasso(s) ? `<small>${proximoPasso(s)}</small>` : ''}</a>${seloNivel(s)}</li>`;
  // o que já foi conquistado aparece primeiro; o resto fica recolhido
  const comecadas = aulas.filter((x) => x.s.nivel).sort((a, b) => b.s.nivel - a.s.nivel || b.s.retidos - a.s.retidos || a.s.faltam - b.s.faltam);
  const futuras = aulas.filter((x) => !x.s.nivel);
  const mostrar = comecadas.length > 6 ? 5 : comecadas.length;
  return `<div class="habilidades cor-${esc(t.cor || 'azul')}"><div class="meta"><span>${conta(2)} de ${aulas.length} praticadas</span><span>${conta(3)} ${conta(3) === 1 ? 'dominada' : 'dominadas'}</span></div>
    ${comecadas.some((x) => x.s.nivel === 2) ? `<p class="aviso">Para chegar a Domina, lembre a habilidade no treino em ${ACERTOS_PARA_DOMINAR} dias diferentes.</p>` : ''}
    ${comecadas.length ? `<ul>${comecadas.slice(0, mostrar).map(linha).join('')}</ul>` : ''}
    ${comecadas.length > mostrar ? `<details><summary>Ver mais ${comecadas.length - mostrar} em andamento</summary><ul>${comecadas.slice(mostrar).map(linha).join('')}</ul></details>` : ''}
    ${futuras.length ? `<details><summary>${futuras.length === 1 ? 'Falta 1 habilidade' : `Faltam ${futuras.length} habilidades`}</summary><ul>${futuras.map(linha).join('')}</ul></details>` : '<p class="selo ok">Você já começou todas.</p>'}</div>`;
}

/** Na tela inicial: o que a pessoa já construiu, o ganho da semana e a habilidade mais perto de subir. */
async function resumoEvolucao(cat) {
  const trilhas = cat.trilhas.filter((t) => t.status === 'ativa' && trilhaIniciada(t));
  if (!trilhas.length) {
    return '';
  }
  const aulas = [];
  for (const t of trilhas) {
    const indice = await indiceTrilha(t);
    aulas.push(...t.materiais.filter((m) => m.id.startsWith('modulo')).map((m) => ({ t, m, s: situacaoAula(t, m, indice) })));
  }
  const inicio = somarDias(dataLocal(), -6);
  const total = (campos, desde = '') => Object.entries(estado.dias).filter(([dia]) => dia >= desde).reduce((s, [, d]) => s + campos.reduce((x, c) => x + (d[c] || 0), 0), 0);
  const praticadas = aulas.filter((x) => x.s.nivel >= 2);
  const novas = praticadas.filter((x) => estado.completas[`${x.t.id}/${x.m.id}`] >= inicio).length;
  const numeros = [
    [criacoes().length, criacoes().length === 1 ? 'coisa criada' : 'coisas criadas', criacoes().filter((x) => x.versoes[0].data >= inicio).length],
    [total(['questoes', 'praticas', 'criacoes']), total(['questoes', 'praticas', 'criacoes']) === 1 ? 'exercício feito' : 'exercícios feitos', total(['questoes', 'praticas', 'criacoes'], inicio)],
    [praticadas.length, praticadas.length === 1 ? 'habilidade praticada' : 'habilidades praticadas', novas],
  ];
  const perto = aulas.filter((x) => x.s.nivel === 1 && x.s.feitos && x.s.faltam).sort((a, b) => a.s.faltam - b.s.faltam || b.s.feitos - a.s.feitos)[0];
  return `<section class="resumo-evolucao"><h2>Sua evolução</h2>
    <div class="numeros">${numeros.filter(([n]) => n).map(([n, rotulo, semana]) => `<div><b>${n}</b><span>${rotulo}</span><small>${semana ? `+${semana} em 7 dias` : ''}</small></div>`).join('')}</div>
    ${perto ? `<a class="perto" href="#/trilha/${esc(perto.t.id)}/ler/${esc(perto.m.id)}"><small>Mais perto de subir</small><strong>${esc(perto.m.habilidade || subtituloModulo(perto.m.titulo))}</strong><span class="trilho"><i style="width:${Math.round((perto.s.feitos / perto.s.total) * 100)}%"></i></span><small>${proximoPasso(perto.s)}</small></a>` : ''}
    <p><a href="#/progresso">Ver toda a minha evolução</a></p></section>`;
}

/** O par mais marcante: um exercício que refaz outro do começo do curso. */
function melhorAntesDepois(trilhas) {
  for (const { t, indice } of trilhas) {
    const pares = t.materiais.flatMap((m) => indice[m.id].praticas.filter((p) => p.antes).map((p) => ({ antes: (estado.praticas[`${t.id}/${p.antes}`] || {}).versoes, depois: ultimaVersao(`${t.id}/${m.id}/${p.id}`) })));
    const par = pares.reverse().find((x) => x.antes && x.depois);
    if (par) {
      return antesDepoisHtml(par.antes[0], par.depois);
    }
  }
  // sem exercício em par, vale o texto que a pessoa voltou para melhorar
  const melhorado = criacoes().filter((x) => x.versoes.length > 1).sort((a, b) => (a.ultima.data < b.ultima.data ? 1 : -1))[0];
  return melhorado ? `<h3>${esc(melhorado.titulo)}</h3>${antesDepoisHtml(melhorado.versoes[0], melhorado.ultima)}` : '';
}

/** Você contra você: os últimos 7 dias ao lado dos 7 anteriores. */
function semanasHtml(agora) {
  const antes = resumoDaSemana(7);
  const linhas = [['Dias estudados', 'dias'], ['Exercícios', 'exercicios'], ['Criações', 'criacoes']];
  const temAntes = linhas.some(([, c]) => antes[c]);
  if (!temAntes && !linhas.some(([, c]) => agora[c])) {
    return '';
  }
  const subiu = linhas.filter(([, c]) => agora[c] > antes[c]).map(([nome]) => nome.toLowerCase());
  const lista = subiu.length > 1 ? `${subiu.slice(0, -1).join(', ')} e ${subiu[subiu.length - 1]}` : subiu[0];
  const inicio = somarDias(dataLocal(), -6);
  const jaEstudava = Object.keys(estado.dias).some((d) => d < inicio && pontosDoDia(d));
  const frase = !temAntes ? (jaEstudava ? 'Que bom que você voltou. A comparação recomeça agora.' : 'Esta é a sua primeira semana. Na próxima, a comparação aparece aqui.')
    : subiu.length ? `Você aumentou: ${lista}.`
      : linhas.every(([, c]) => agora[c] === antes[c]) ? 'Você manteve o ritmo da semana anterior.'
        : 'Semana mais leve que a anterior, e tudo bem. Um exercício hoje já conta.';
  return `<div class="semanas"><p><b>${frase}</b></p>${linhas.map(([nome, c]) => {
    const maior = Math.max(agora[c], antes[c], 1);
    const barraDe = (n, classe, rotulo) => `<div class="${classe}"><small>${rotulo}</small><span class="trilho"><i style="width:${Math.round((n / maior) * 100)}%"></i></span><b>${n}</b></div>`;
    return `<section><h3>${nome}${temAntes && agora[c] > antes[c] ? ` <em>+${agora[c] - antes[c]}</em>` : ''}</h3>${barraDe(agora[c], 'agora', 'Últimos 7 dias')}${temAntes ? barraDe(antes[c], 'antes', '7 dias antes') : ''}</section>`;
  }).join('')}</div>`;
}

function precisaoHtml() {
  const semanas = [];
  for (let k = 5; k >= 0; k -= 1) {
    let certas = 0;
    let total = 0;
    for (let d = 0; d < 7; d += 1) {
      const dia = estado.dias[somarDias(dataLocal(), -(k * 7 + d))] || {};
      certas += dia.certas || 0;
      total += dia.respondidas || 0;
    }
    semanas.push({ certas, total, nome: k === 0 ? 'esta semana' : k === 1 ? 'semana passada' : `há ${k} semanas` });
  }
  const com = semanas.filter((x) => x.total);
  if (!com.length) {
    return '';
  }
  return `<h2>Acertos por semana</h2><div class="barras-treino largas">${com.map((x) => { const pct = Math.round((x.certas / x.total) * 100); return `<div title="${x.certas} de ${x.total}"><i style="height:${Math.max(6, pct)}%"></i><b>${pct}%</b><small>${x.nome}</small></div>`; }).join('')}</div>`;
}

/* ---------- Revisão entre colegas ---------- */

const ENDERECO_PUBLICO = 'https://estevaocarvalho3.github.io/hub-estudos/';

/** Os dados viajam no próprio link, depois do #: não passam por servidor nenhum. */
function paraCodigo(dados) {
  return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(dados)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function doCodigo(codigo) {
  try {
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(codigo.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)))) || {};
  } catch (erro) {
    return {};
  }
}

function enderecoDoHub(rota) {
  const noHub = /(^|\.)github\.io$|^127\.0\.0\.1$|^localhost$/.test(window.location.hostname);
  return `${noHub ? window.location.origin + window.location.pathname : ENDERECO_PUBLICO}#/${rota}`;
}

function linkParaColega(chave, versao) {
  return enderecoDoHub(`colega/${paraCodigo({ n: estado.nome, k: chave, c: versao.campos.map((c) => c.valor) })}`);
}

function lerLinkDoColega(codigo) {
  const d = doCodigo(codigo);
  if (typeof d.k !== 'string' || !Array.isArray(d.c)) {
    throw new Error('Este link de revisão está incompleto. Peça para a pessoa copiar de novo.');
  }
  return { nome: String(d.n || '').slice(0, 60), chave: d.k, valores: d.c.map(String) };
}

async function telaDesafio(codigo) {
  const d = doCodigo(codigo);
  if (typeof d.t !== 'string' || !Array.isArray(d.i)) {
    throw new Error('Este link de desafio está incompleto. Peça para a pessoa copiar de novo.');
  }
  await telaTreino(d.t, { nome: String(d.n || '').slice(0, 60), itens: d.i.slice(0, 20).map(String), certas: Number(d.c) || 0 });
}

async function telaColega(codigo) {
  marcarNav('criacoes');
  const { nome, chave, valores } = lerLinkDoColega(codigo);
  const [trilhaId, moduloId, praticaId] = chave.split('/');
  const t = await trilhaPorId(trilhaId);
  const p = ((await indiceTrilha(t))[moduloId] || { praticas: [] }).praticas.find((x) => x.id === praticaId);
  if (!p) {
    throw new Error('Este exercício mudou de lugar. Peça um link novo.');
  }
  const autor = nome || 'Seu colega';
  const pontos = p.confira.length ? p.confira : ['Entendi sem precisar perguntar'];
  app.innerHTML = `<div class="cor-${esc(t.cor)}"><h1>${esc(autor)} pediu a sua revisão</h1>
    <p class="sub">Leia como quem não participou da conversa. O melhor presente é uma pergunta que o texto não responde.</p>
    <section class="pratica criar"><span class="etiqueta">${esc(t.titulo)}</span><h4>${esc(p.titulo)}</h4><p class="aviso">${esc(p.pedido)}</p>
      ${camposHtml(p.campos.map((c, k) => ({ rotulo: c.rotulo, valor: valores[k] || '' })))}
      <form><fieldset class="confira"><legend>Marque o que o texto já tem</legend>${pontos.map((c, k) => `<label><input type="checkbox" data-c="${k}"><span>${esc(c)}</span></label>`).join('')}</fieldset>
        <label class="campo"><b>Uma coisa boa</b><textarea rows="2" id="bom" placeholder="Ex.: o exemplo com números ajudou muito"></textarea></label>
        <label class="campo"><b>Uma pergunta que ficou</b><textarea rows="2" id="duvida" placeholder="Ex.: e se o cliente..."></textarea></label>
        <p class="ruim" role="status" id="falta"></p><div class="acoes"><button class="principal">Copiar minha revisão</button></div><div id="depois" hidden><p>Revisão copiada. Agora cole na conversa com quem pediu.</p><a class="botao" href="#/trilha/${esc(trilhaId)}/ler/${esc(moduloId)}/${esc(praticaId)}">Fazer este exercício também</a></div></form></section></div>`;
  let contou = false;
  app.querySelector('form').onsubmit = (evento) => {
    evento.preventDefault();
    const bom = document.getElementById('bom').value.trim();
    const duvida = document.getElementById('duvida').value.trim();
    document.getElementById('falta').textContent = duvida ? '' : 'Escreva pelo menos uma pergunta. É ela que ajuda a melhorar.';
    if (!duvida) {
      return;
    }
    const marcas = [...app.querySelectorAll('[data-c]')].map((x) => `${x.checked ? '✓' : '○'} ${pontos[Number(x.dataset.c)]}`).join('\n');
    copiarTexto(`Revisei "${p.titulo}"\n${marcas}\n${bom ? `Gostei: ${bom}\n` : ''}Pergunta: ${duvida}`, app.querySelector('form .principal'));
    document.getElementById('depois').hidden = false;
    if (!contou) {
      contou = true;
      registrar('revisao');
      salvar();
    }
  };
}

/** Uma criação de outro dia que ainda tem o que melhorar. */
function criacaoParaMelhorar(trilhaId, indice) {
  const limite = somarDias(dataLocal(), -2);
  return criacoes(trilhaId).filter((x) => x.ultima.data <= limite).map((x) => {
    const p = indice[x.modulo] && indice[x.modulo].praticas.find((y) => y.id === x.chave.split('/')[2]);
    return { ...x, faltam: p ? p.confira.length - x.ultima.marcados.length : 0 };
  }).filter((x) => x.faltam > 0).sort((a, b) => b.faltam - a.faltam)[0];
}

/** Pede perguntas, não uma resposta pronta: quem melhora o texto é quem está estudando. */
function pedidoParaIa(p, versao) {
  return `Estou estudando e escrevi o texto abaixo como exercício. Revise como um colega exigente.

Exercício: ${p.titulo}
O que foi pedido: ${p.pedido}
${p.confira.length ? `\nO texto deveria cumprir:\n${p.confira.map((c) => `- ${c}`).join('\n')}\n` : ''}
Meu texto:
"""
${versao.campos.map((c) => `${c.rotulo}: ${c.valor}`).join('\n')}
"""

Responda em português simples:
1. Uma coisa que ficou clara.
2. O trecho mais vago, citando as minhas palavras.
3. Até três perguntas que o meu texto não responde.

Não reescreva por mim. Se algo estiver errado, diga o que é e por quê. Se não tiver certeza, avise.`;
}

/* ---------- Marcos ---------- */

function baixarArquivo(nome, texto, tipo) {
  const url = URL.createObjectURL(new Blob([texto], { type: tipo }));
  const link = document.createElement('a');
  link.href = url;
  link.download = nome;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/** Cada marco nasce de algo que a pessoa fez, e mostra quanto falta para o próximo. */
function marcos(trilhas) {
  const dias = Object.values(estado.dias);
  const soma = (campo) => dias.reduce((s, d) => s + (d[campo] || 0), 0);
  const niveis = trilhas.flatMap(({ t, indice }) => t.materiais.filter((m) => m.id.startsWith('modulo')).map((m) => situacaoAula(t, m, indice).nivel));
  const exercicios = dias.reduce((s, d) => s + exerciciosDoDia(d), 0);
  const feitas = criacoes().length;
  return [
    ['Fez o primeiro exercício', exercicios, 1],
    ['Criou a primeira coisa', feitas, 1],
    ['Voltou e melhorou um texto seu', soma('versoes'), 1],
    ['Fez um treino sem olhar a aula', soma('treinos'), 1],
    ['Desenhou uma ideia de memória', Object.keys(estado.desenhos).length, 1],
    ['Praticou uma aula inteira', niveis.filter((n) => n >= 2).length, 1],
    ['Estudou em 7 dias diferentes', dias.filter((d) => d.pontos > 0).length, 7],
    ['Criou 5 coisas', feitas, 5],
    ['Lembrou depois: dominou uma habilidade', niveis.filter((n) => n >= 3).length, 1],
    ['Praticou 5 aulas inteiras', niveis.filter((n) => n >= 2).length, 5],
    ['Respondeu 100 exercícios', exercicios, 100],
    ['Passou na avaliação final de um curso', estado.tentativas.filter((x) => x.aprovado && trilhas.some(({ t }) => t.id === x.trilha && t.tipo === 'curso')).length, 1],
    ['Completou um projeto', trilhas.filter(({ t }) => (t.projetos || []).some((x) => pecasDoProjeto(t, x).every((y) => y.versao))).length, 1],
    ['Estudou em 30 dias diferentes', dias.filter((d) => d.pontos > 0).length, 30],
    ['Criou 20 coisas', feitas, 20],
    ['Dominou 10 habilidades', niveis.filter((n) => n >= 3).length, 10],
  ].map(([texto, tem, precisa]) => {
    // marco conquistado não some, mesmo que o nível de uma aula caia depois
    if (tem >= precisa && !estado.marcos[texto]) {
      estado.marcos[texto] = dataLocal();
    }
    return { texto, tem: Math.min(tem, precisa), precisa, feito: Boolean(estado.marcos[texto]), data: estado.marcos[texto] };
  });
}

let esperaMarcos = 0;

/** Avisa na hora da conquista. Espera a pessoa parar de digitar e não interrompe o que ela faz. */
function conferirMarcos() {
  clearTimeout(esperaMarcos);
  esperaMarcos = setTimeout(async () => {
    const cat = await catalogo();
    const trilhas = [];
    for (const t of cat.trilhas.filter((x) => x.status === 'ativa' && trilhaIniciada(x))) {
      trilhas.push({ t, indice: await indiceTrilha(t) });
    }
    const antes = Object.keys(estado.marcos);
    marcos(trilhas);
    const novos = Object.keys(estado.marcos).filter((x) => !antes.includes(x));
    if (novos.length) {
      salvar();
      avisarMarco(novos);
    }
  }, 900);
}

function avisarMarco(novos) {
  let faixa = document.getElementById('faixa-marco');
  if (!faixa) {
    faixa = document.createElement('div');
    faixa.id = 'faixa-marco';
    faixa.setAttribute('role', 'status');
    document.body.append(faixa);
  }
  faixa.innerHTML = `<b>✓</b><span><small>Novo marco${novos.length > 1 ? ` e mais ${novos.length - 1}` : ''}</small>${esc(novos[novos.length - 1])}</span><a href="#/progresso">Ver</a>`;
  faixa.className = 'aberta';
  clearTimeout(faixa.espera);
  faixa.espera = setTimeout(() => { faixa.className = ''; }, 7000);
}

function marcosHtml(trilhas) {
  const lista = marcos(trilhas);
  salvar();
  const feitos = lista.filter((x) => x.feito);
  const proximos = lista.filter((x) => !x.feito).slice(0, 3);
  return `<h2>Marcos <small>${feitos.length} de ${lista.length}</small></h2><div class="missoes marcos">
    ${feitos.length ? `<ul>${feitos.map((x) => `<li class="feito"><i>✓</i><span>${x.texto}</span><small>${formatarData(x.data)}</small></li>`).join('')}</ul>` : ''}
    ${proximos.length ? `<h3>${feitos.length ? 'Os próximos' : 'Comece por estes'}</h3><ul>${proximos.map((x) => `<li><i></i><span>${x.texto}</span><small>${x.tem}/${x.precisa}</small></li>`).join('')}</ul>` : ''}</div>`;
}

/** Evento diário para o calendário do celular ou do computador. */
function lembreteDiario(hora, combinado) {
  const limpar = (x) => x.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\s+/g, ' ');
  const inicio = `${somarDias(dataLocal(), 1).replace(/-/g, '')}T${hora.replace(':', '')}00`;
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Hub de Estudos//PT-BR', 'BEGIN:VEVENT',
    `UID:estudo-${Date.now()}@hub-estudos`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART:${inicio}`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY', 'SUMMARY:Estudar 10 minutos',
    `DESCRIPTION:${limpar(`${combinado ? `${combinado}. ` : ''}Um exercício já conta o dia. ${ENDERECO_PUBLICO}`)}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Hora de estudar', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
}

/* ---------- Calendário de estudo ---------- */

/** Doze semanas, uma coluna por semana. Dia vazio não é falta: só fica em branco. */
function calendarioHtml(semanas = 12) {
  const hoje = dataLocal();
  const [ano, mes, dia] = hoje.split('-').map(Number);
  const inicio = somarDias(hoje, -(new Date(ano, mes - 1, dia).getDay() + (semanas - 1) * 7));
  const datas = Array.from({ length: semanas * 7 }, (_, k) => somarDias(inicio, k)).filter((d) => d <= hoje);
  const pontos = (d) => (estado.dias[d] || {}).pontos || 0;
  const forca = (d) => (!pontos(d) ? 0 : pontos(d) >= estado.meta ? 3 : pontos(d) >= estado.meta / 2 ? 2 : 1);
  const ativos = datas.filter(pontos).length;
  return `<h2>Meu calendário</h2><p class="aviso">${ativos} ${ativos === 1 ? 'dia estudado' : 'dias estudados'} nas últimas ${semanas} semanas.</p>
    <div class="calendario" role="img" aria-label="${ativos} dias com estudo nas últimas ${semanas} semanas">${datas.map((d) => `<i class="f${forca(d)}${d === hoje ? ' hoje' : ''}" title="${formatarData(d)}: ${pontos(d)} pontos"></i>`).join('')}</div>
    <p class="aviso legenda-calendario"><i class="f0"></i> sem estudo <i class="f1"></i> estudou <i class="f3"></i> meta cumprida</p>`;
}

/* ---------- Projeto do curso ---------- */

function pecasDoProjeto(t, projeto) {
  return projeto.pecas.map((x) => {
    const [modulo, pratica] = x.pratica.split('/');
    return { ...x, modulo: t.materiais.find((m) => m.id === modulo), link: `#/trilha/${t.id}/ler/${modulo}/${pratica}`, versao: ultimaVersao(`${t.id}/${x.pratica}`) };
  });
}

/** Convite curto, para a página do curso. */
function projetosHtml(t) {
  return (t.projetos || []).map((projeto) => {
    const pecas = pecasDoProjeto(t, projeto);
    const prontas = pecas.filter((x) => x.versao).length;
    return `<a class="projeto-cartao cor-${esc(t.cor || 'azul')}" href="#/trilha/${esc(t.id)}/projeto/${esc(projeto.id)}"><span><small>Seu projeto</small><strong>${esc(projeto.titulo)}</strong></span>
      <span class="pecas" aria-hidden="true">${pecas.map((x) => `<i class="${x.versao ? 'pronta' : ''}"></i>`).join('')}</span><span class="aviso">${prontas} de ${pecas.length} peças prontas</span></a>`;
  }).join('');
}

/** A peça que acabou de entrar no projeto, para o fim da aula. */
function avisoDoProjeto(t, moduloId) {
  const projeto = (t.projetos || []).find((x) => x.pecas.some((y) => y.pratica.startsWith(`${moduloId}/`)));
  if (!projeto) {
    return '';
  }
  const pecas = pecasDoProjeto(t, projeto);
  const prontas = pecas.filter((x) => x.versao).length;
  return prontas ? `<p>Seu projeto cresceu: <a href="#/trilha/${esc(t.id)}/projeto/${esc(projeto.id)}">${esc(projeto.titulo)}</a>, ${prontas} de ${pecas.length} peças.</p>` : '';
}

async function telaProjeto(id, projetoId) {
  marcarNav('inicio');
  const t = await trilhaPorId(id);
  const projeto = (t.projetos || []).find((x) => x.id === projetoId);
  if (!projeto) {
    throw new Error('Projeto não encontrado.');
  }
  const pecas = pecasDoProjeto(t, projeto);
  const prontas = pecas.filter((x) => x.versao);
  const proxima = pecas.find((x) => !x.versao);
  app.innerHTML = `<a class="voltar" href="#/trilha/${esc(id)}">← ${esc(t.titulo)}</a>
    <div class="documento cor-${esc(t.cor || 'azul')}"><span class="etiqueta">Seu projeto</span><h1>${esc(projeto.titulo)}</h1><p class="sub">${esc(projeto.para)}</p>
      ${barra(Math.round((prontas.length / pecas.length) * 100))}<p class="aviso">${prontas.length} de ${pecas.length} peças prontas. ${proxima ? 'Cada peça nasce em uma aula e aparece aqui sozinha.' : 'Projeto completo. Mostre para alguém.'}</p>
      ${prontas.length ? '<div class="acoes"><button id="copiar-projeto">Copiar</button><button id="baixar-projeto">Baixar em um arquivo</button><button id="imprimir">Imprimir ou salvar em PDF</button></div>' : ''}
      ${pecas.map((x, k) => `<section class="${x.versao ? '' : 'vazia'}"><h2><i>${x.versao ? '✓' : k + 1}</i>${esc(x.nome)}</h2>
        ${x.versao ? `${camposHtml(x.versao.campos)}<p class="so-tela"><a href="${esc(x.link)}">Melhorar esta parte</a></p>` : `<p class="aviso">${x === proxima ? `<a class="botao principal" href="${esc(x.link)}">Criar esta peça</a>` : `Nasce em: ${esc(subtituloModulo(x.modulo.titulo))}`}</p>`}</section>`).join('')}</div>`;
  if (prontas.length) {
    const texto = `# ${projeto.titulo}\n\n${prontas.map((x) => `## ${x.nome}\n\n${x.versao.campos.map((c) => (x.versao.campos.length > 1 ? `**${c.rotulo}**\n\n${c.valor}` : c.valor)).join('\n\n')}`).join('\n\n')}\n`;
    const mostrou = () => { estado.mostrados[`${id}/${projeto.id}`] = dataLocal(); salvar(); };
    document.getElementById('copiar-projeto').onclick = (e) => { copiarTexto(texto, e.currentTarget); mostrou(); };
    document.getElementById('baixar-projeto').onclick = () => { baixarArquivo(`projeto-${projeto.id}.md`, texto, 'text/markdown'); mostrou(); };
    document.getElementById('imprimir').onclick = () => { mostrou(); window.print(); };
  }
}

/* ---------- Certeza ---------- */

/** Errar com certeza é o achado mais valioso do treino: é o que a pessoa não sabia que não sabia. */
function certezaHtml(resultado) {
  const surpresas = resultado.filter((r) => r.certeza === 'sim' && !r.certo);
  const sorte = resultado.filter((r) => r.certeza === 'nao' && r.certo).length;
  const firmes = resultado.filter((r) => r.certeza === 'sim' && r.certo).length;
  if (!surpresas.length && !sorte && !firmes) {
    return '';
  }
  const aulas = [...new Set(surpresas.map((r) => subtituloModulo(r.item.m.titulo)))];
  return `<div class="certeza-resumo">${surpresas.length ? `<p><strong>Comece por aqui:</strong> você tinha certeza e errou ${surpresas.length === 1 ? '1 vez' : `${surpresas.length} vezes`}, em ${esc(aulas.join(' e em '))}.</p>` : ''}
    ${firmes ? `<p>Acertou com certeza: ${firmes}. Isso você já sabe.</p>` : ''}
    ${sorte ? `<p>Acertou em dúvida: ${sorte}. Vale treinar mais uma vez.</p>` : ''}</div>`;
}

/** O resumo mostra o que foi feito e onde travou: assim a conversa é sobre o estudo, não sobre presença. */
function textoDaSemana(semana) {
  const desde = somarDias(dataLocal(), -6);
  const novas = criacoes().filter((x) => x.ultima.data >= desde).map((x) => x.titulo);
  const travas = [...new Set(Object.values(estado.erros).map((e) => e.origem).filter(Boolean).map(subtituloModulo))].slice(0, 2);
  return [`Minha semana de estudo${estado.nome ? ` (${estado.nome})` : ''}: ${semana.dias} de 7 dias, ${semana.exercicios} ${semana.exercicios === 1 ? 'exercício' : 'exercícios'}.`,
    novas.length ? `Criei: ${novas.slice(0, 4).join('; ')}${novas.length > 4 ? ` e mais ${novas.length - 4}` : ''}.` : '',
    travas.length ? `Ainda erro em: ${travas.join('; ')}. Você me explica?` : 'O que você criou esta semana?'].filter(Boolean).join('\n');
}
