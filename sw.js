'use strict';

/* Estudar sem internet: busca sempre a versão nova e guarda uma cópia.
   A cópia só aparece quando a rede falha ou demora demais. */
const CACHE = 'hub-estudos-1';
const BASE = ['./', 'styles.css', 'pratica.js', 'app.js', 'vendor/katex.min.css', 'vendor/marked.min.js', 'vendor/katex.min.js', 'content/catalogo.json'];
const ESPERA = 3000;
let lentaAte = 0;

self.addEventListener('install', (evento) => {
  self.skipWaiting();
  evento.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASE)));
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(caches.keys()
    .then((nomes) => Promise.all(nomes.filter((n) => n.startsWith('hub-estudos-') && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

async function daRede(pedido) {
  const resposta = await fetch(pedido);
  if (resposta.ok && resposta.status === 200) {
    const copia = resposta.clone();
    try {
      const cache = await caches.open(CACHE);
      await cache.put(pedido, copia);
      // um arquivo, uma cópia: a de ?v=2 substitui a de ?v=1
      const outras = (await cache.keys(pedido, { ignoreSearch: true })).filter((x) => x.url !== pedido.url);
      await Promise.all(outras.map((x) => cache.delete(x)));
    } catch (erro) {
      // sem espaço para guardar: a página segue com a resposta da rede
    }
  }
  return resposta;
}

self.addEventListener('fetch', (evento) => {
  const pedido = evento.request;
  if (pedido.method !== 'GET' || new URL(pedido.url).origin !== self.location.origin) {
    return;
  }
  const rede = daRede(pedido);
  evento.waitUntil(rede.catch(() => {}));
  evento.respondWith((async () => {
    const exata = await caches.match(pedido);
    const guardada = exata || await caches.match(pedido, { ignoreSearch: true });
    // página nova com programa antigo quebraria a tela: outra versão só serve se a rede falhar
    const outraVersao = pedido.url.includes('?v=') && !exata;
    if (!guardada) {
      return rede;
    }
    // rede caída ou servidor com defeito: a cópia serve
    const boa = rede.then((r) => (r.status >= 500 ? guardada : r), () => guardada);
    if (outraVersao) {
      return boa;
    }
    // depois da primeira demora, usa a cópia direto por um minuto e atualiza por trás
    const espera = Date.now() < lentaAte ? 0 : ESPERA;
    const demora = new Promise((ok) => {
      setTimeout(() => ok(null), espera);
    });
    const resposta = await Promise.race([boa, demora]);
    if (!resposta) {
      lentaAte = Date.now() + 60000;
    }
    return resposta || guardada;
  })());
});
