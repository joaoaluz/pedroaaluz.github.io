{
  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
  const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- O mapa: cada serviço é uma ilha, cada mensagem é um barco ---------- */

  // Posições em fração da largura e da altura: [computador], [celular].
  const ILHAS = {
    api: { nome: "API Gateway", largo: [0.14, 0.17], estreito: [0.25, 0.09], desenho: "farol" },
    criar: { nome: "Lambda", largo: [0.4, 0.13], estreito: [0.74, 0.17], desenho: "casa" },
    avisos: { nome: "EventBridge", largo: [0.66, 0.18], estreito: [0.34, 0.3], desenho: "antena" },
    estoque: { nome: "Estoque", largo: [0.88, 0.37], estreito: [0.17, 0.6], desenho: "palafita", fila: true },
    nota: { nome: "Nota fiscal", largo: [0.86, 0.68], estreito: [0.5, 0.585], desenho: "palafita", fila: true },
    entrega: { nome: "Entrega", largo: [0.62, 0.82], estreito: [0.83, 0.6], desenho: "palafita", fila: true },
    fluxo: { nome: "Step Functions", largo: [0.38, 0.56], estreito: [0.6, 0.79], desenho: "mercado" },
    banco: { nome: "DynamoDB", largo: [0.14, 0.78], estreito: [0.25, 0.915], desenho: "caixa" },
  };
  const SETORES = ["estoque", "nota", "entrega"];
  const TRECHOS = [["api", "criar", 0.14], ["criar", "avisos", -0.16], ["fluxo", "banco", 0.16]];

  const DESENHOS = {
    farol: '<path class="papel" d="M-6 14 -4-10H4L6 14z"/><path class="cor" d="M-5 2H5L5.600 8H-5.600zM-5-10H5V-16H-5z"/><path class="tinta" d="M-7-16H7L0-22z"/>',
    casa: '<path class="papel" d="M-13 14V-3H13V14z"/><path class="cor" d="M-17-3 0-17 17-3z"/><path class="traco" d="M-3 10 0 2M-4-0C-1-1 0 2 4 10"/>',
    antena: '<path class="traco" d="M-9 14 0-14 9 14M-6 5H6M-3-4H3"/><circle class="cor" cy="-16" r="3.500"/><path class="traco" d="M-8-22A10 10 0 0 0-8-10M8-22A10 10 0 0 1 8-10"/>',
    palafita: '<path class="traco" d="M-9 14V6M0 14V6M9 14V6"/><path class="papel" d="M-12 6V-6H12V6z"/><path class="tinta" d="M-16-6-9-15H9L16-6z"/><path class="cor" d="M-3 6V-1H3V6z"/>',
    mercado: '<path class="papel" d="M-20 14V-2H20V14z"/><path class="papel" d="M-20 14V-12H-12V14zM20 14V-12H12V14z"/><path class="cor" d="M-21-12-16-22-11-12zM21-12 16-22 11-12z"/><path class="tinta" d="M-12-2 0-9 12-2z"/><path class="tinta" d="M-4 14V5H4V14z"/>',
    caixa: '<path class="traco" d="M-8 14V4M8 14V4M-8 13 8 5M8 13-8 5"/><path class="papel" d="M-13-12V2C-13 6 13 6 13 2V-12z"/><ellipse class="cor" cy="-12" rx="13" ry="4"/>',
  };
  const BARCO = '<path class="traco" d="M-22 9q4-3 8 0M14 9q4-3 8 0"/><path class="tinta" d="M-17 0H17L12 8H-12z"/><path class="papel" d="M-9 0V-7H7V0z"/><path class="cor" d="M-12-7V-11H10V-7z"/>';
  const ACAIZEIRO = '<path class="traco" d="M0 0C1-6 0-10 1-15M1-15C-3-19-7-18-9-15M1-15C-2-21-5-22-8-21M1-15C2-21 5-22 8-21M1-15C5-19 9-18 11-15"/>';

  const mapa = $("#mapa");
  const partes = {};
  let largo = true;
  let L = 0;
  let A = 0;

  const ponto = (id) => { const [x, y] = ILHAS[id][largo ? "largo" : "estreito"]; return [x * L, y * A]; };
  const raio = () => (largo ? 54 : 33);

  // Contorno irregular, sempre igual para a mesma semente.
  function costa(cx, cy, r, semente, achatada = 0.72) {
    const n = 11;
    const pontos = Array.from({ length: n }, (_, i) => {
      const ruido = Math.sin(semente * 12.9 + i * 78.2) * 43758.5;
      const k = r * (0.86 + 0.28 * (ruido - Math.floor(ruido)));
      const a = (i / n) * Math.PI * 2;
      return [cx + Math.cos(a) * k * 1.25, cy + Math.sin(a) * k * achatada];
    });
    const meio = (p, q) => `${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)}`;
    return `M${meio(pontos[n - 1], pontos[0])}` + pontos.map((p, i) => `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${meio(p, pontos[(i + 1) % n])}`).join("") + "z";
  }

  // Curva entre dois pontos, começando e terminando na beira das ilhas.
  function curva([x1, y1], [x2, y2], dobra, folgaA, folgaB) {
    const d = Math.hypot(x2 - x1, y2 - y1);
    const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d];
    const [ax, ay] = [x1 + ux * folgaA, y1 + uy * folgaA * 0.8];
    const [bx, by] = [x2 - ux * folgaB, y2 - uy * folgaB * 0.8];
    const [mx, my] = [(ax + bx) / 2 - uy * d * dobra, (ay + by) / 2 + ux * d * dobra];
    return `M${ax.toFixed(1)} ${ay.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
  }

  // A fila (boia SQS) fica no caminho entre o aviso e o setor.
  function boia(id) {
    if (!largo) return [{ estoque: 0.17, nota: 0.47, entrega: 0.78 }[id] * L, 0.46 * A];
    const [a, b] = [ponto("avisos"), ponto(id)];
    return [(a[0] + b[0]) / 2 + 4, (a[1] + b[1]) / 2];
  }

  function desenhar() {
    L = mapa.clientWidth;
    A = mapa.clientHeight;
    if (!L) return;
    largo = L > 560;
    mapa.setAttribute("viewBox", `0 0 ${L} ${A}`);
    const r = raio();
    const ids = Object.keys(ILHAS);
    let s = "";

    const linhas = Math.round(A / 44);
    for (let i = 0; i < linhas; i++) {
      const y = 24 + i * 44;
      const x = ((i * 0.381) % 1) * L * 0.8;
      s += `<path class="onda" d="M${x.toFixed(0)} ${y}q8-6 16 0t16 0t16 0M${((x + L * 0.47) % (L * 0.94)).toFixed(0)} ${y + 18}q8-6 16 0t16 0"/>`;
    }
    ids.forEach((id, i) => { const [x, y] = ponto(id); s += `<path class="raso" d="${costa(x, y, r * 1.62, i + 1)}"/>`; });
    ids.forEach((id, i) => { const [x, y] = ponto(id); s += `<path class="fundo" d="${costa(x, y, r * 1.34, i + 1)}"/>`; });

    const rotas = {};
    for (const [a, b, dobra] of TRECHOS) rotas[`${a}-${b}`] = curva(ponto(a), ponto(b), dobra * (largo ? 1 : 0.8), r * 1.25, r * 1.25);
    for (const id of SETORES) {
      rotas[`fila-${id}`] = curva(ponto("avisos"), boia(id), 0.08, r * (id === "estoque" && largo ? 1.2 : 1.85), 10);
      rotas[`${id}-chega`] = curva(boia(id), ponto(id), -0.08, 10, r * 1.2);
      rotas[`${id}-fluxo`] = curva(ponto(id), ponto("fluxo"), largo ? { estoque: 0.04, nota: 0.08, entrega: 0.12 }[id] : { estoque: -0.1, nota: 0.06, entrega: 0.1 }[id], r * (largo ? 1.25 : 1.9), r * 1.4);
    }
    for (const [nome, d] of Object.entries(rotas)) s += `<path class="rota" data-rota="${nome}" d="${d}"/>`;

    for (const id of SETORES) {
      const [x, y] = boia(id);
      s += `<circle class="cor" cx="${x}" cy="${y}" r="7"/><circle class="papel" cx="${x}" cy="${y}" r="2.500"/><text x="${x}" y="${y - 14}">SQS</text>`;
    }
    ids.forEach((id, i) => {
      const [x, y] = ponto(id);
      const escala = largo ? 1.55 : 1.05;
      s += `<path class="terra" d="${costa(x, y, r, i + 1)}"/><path class="nivel" d="${costa(x, y, r * 0.8, i + 1)}"/><path class="nivel" d="${costa(x, y, r * 0.6, i + 1)}"/>`;
      s += `<g transform="translate(${x + r * 0.82} ${y + 6}) scale(${escala})">${ACAIZEIRO}</g>`;
      s += `<g transform="translate(${x - r * 0.72} ${y + 2}) scale(${escala * 0.8})">${ACAIZEIRO}</g>`;
      s += `<g transform="translate(${x} ${y - 4}) scale(${escala})">${DESENHOS[ILHAS[id].desenho]}</g>`;
      s += `<text class="nome" x="${x}" y="${y + r * 0.72 + 20}">${ILHAS[id].nome}</text><text class="estado" data-estado="${id}" x="${x}" y="${y + r * 0.72 + 38}"></text>`;
    });
    if (largo) s += `<text class="rio" x="${L * 0.16}" y="${A * 0.47}">Rio dos Eventos</text>`;
    for (let i = 0; i < 4; i++) s += `<g class="barco" data-barco="${i}">${BARCO}</g>`;
    mapa.innerHTML = s;

    partes.rotas = Object.fromEntries($$("[data-rota]", mapa).map((e) => [e.dataset.rota, e]));
    partes.barcos = $$("[data-barco]", mapa);
    partes.estados = Object.fromEntries($$("[data-estado]", mapa).map((e) => [e.dataset.estado, e]));
    atracar();
  }

  function posicionar(barco, x, y, paraEsquerda) {
    barco.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${paraEsquerda ? -1 : 1} 1)`);
  }
  // O barco parado no começo mostra de onde a viagem sai.
  function atracar() {
    partes.barcos.forEach((b, i) => b.classList.toggle("visivel", i === 0));
    const p = partes.rotas["api-criar"].getPointAtLength(0);
    posicionar(partes.barcos[0], p.x, p.y, false);
    for (const e of Object.values(partes.estados)) e.textContent = "";
  }

  /* ---------- A viagem ---------- */

  const botao = $("#enviar");
  const agora = $("#agora");
  const passos = $$("#passos li");
  let viagem = 0;
  let numero = 1042;

  const pausa = (ms) => new Promise((ok) => setTimeout(ok, ms));
  class Cancelada extends Error {}
  const conferir = (v) => { if (v !== viagem) throw new Cancelada(); };

  async function navegar(v, barco, rota, ms, volta = false) {
    const caminho = partes.rotas[rota];
    const total = caminho.getTotalLength();
    const em = (t) => caminho.getPointAtLength(total * (volta ? 1 - t : t));
    barco.classList.add("visivel");
    const esquerda = em(1).x < em(0).x;
    if (semMovimento.matches) { posicionar(barco, em(1).x, em(1).y, esquerda); await pausa(500); conferir(v); return; }
    await new Promise((ok) => {
      const inicio = performance.now();
      const quadro = (tempo) => {
        const t = Math.min(1, Math.max(0, (tempo - inicio) / ms));
        const p = em(t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
        if (v === viagem) posicionar(barco, p.x, p.y, esquerda);
        if (t < 1 && v === viagem) requestAnimationFrame(quadro); else ok();
      };
      requestAnimationFrame(quadro);
    });
    conferir(v);
  }

  function marcar(n, frase) {
    passos.forEach((li, i) => {
      li.classList.toggle("feito", i < n - 1);
      if (i === n - 1) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    agora.textContent = frase;
  }

  async function atender(v, i, falhar) {
    const id = SETORES[i];
    const barco = partes.barcos[i + 1];
    const estado = partes.estados[id];
    await navegar(v, barco, `fila-${id}`, 900);
    estado.textContent = "na fila";
    await pausa(300 + i * 350); conferir(v);
    estado.textContent = "processando";
    await navegar(v, barco, `${id}-chega`, 700);
    if (falhar) {
      estado.textContent = "falhou";
      agora.textContent = "O cálculo da entrega falhou. Só essa mensagem volta para a fila; as outras seguem.";
      await pausa(900); conferir(v);
      await navegar(v, barco, `${id}-chega`, 700, true);
      estado.textContent = "de volta à fila";
      await pausa(1500); conferir(v);
      estado.textContent = "tentando de novo";
      await navegar(v, barco, `${id}-chega`, 700);
      agora.textContent = "A segunda tentativa deu certo, sem ninguém precisar refazer o pedido.";
    }
    await pausa(500); conferir(v);
    estado.textContent = "pronto";
    await navegar(v, barco, `${id}-fluxo`, 1100);
    barco.classList.remove("visivel");
  }

  async function enviar() {
    const v = ++viagem;
    const pedido = numero++;
    const falhar = $("#falhar").checked;
    const principal = partes.barcos[0];
    atracar();
    botao.textContent = "Recomeçar";
    // No celular o mapa fica abaixo do botão: traz a viagem para a tela.
    if (!largo) agora.scrollIntoView({ block: "start", behavior: semMovimento.matches ? "auto" : "smooth" });
    try {
      marcar(1, `Pedido ${pedido} recebido. Quem comprou já tem a resposta e não precisa esperar o resto.`);
      await navegar(v, principal, "api-criar", 1000);
      marcar(2, "A função valida os dados e grava o pedido.");
      await pausa(900); conferir(v);
      await navegar(v, principal, "criar-avisos", 900);
      marcar(3, "Um aviso só: “pedido criado”. Quem precisa dele já está inscrito.");
      await pausa(900); conferir(v);
      principal.classList.remove("visivel");
      marcar(4, "Estoque, nota fiscal e entrega andam ao mesmo tempo, cada um com a sua fila.");
      await Promise.all(SETORES.map((_, i) => atender(v, i, falhar && SETORES[i] === "entrega")));
      conferir(v);
      marcar(5, "As três respostas chegaram. Só agora o fluxo segue.");
      await pausa(900); conferir(v);
      await navegar(v, principal, "fluxo-banco", 1000);
      marcar(7, falhar
        ? `Pedido ${pedido} concluído. A entrega caiu no meio do caminho e nada se perdeu.`
        : `Pedido ${pedido} concluído, com estoque, nota e entrega resolvidos.`);
      botao.textContent = "Enviar outro pedido";
    } catch (erro) {
      if (!(erro instanceof Cancelada)) throw erro;
    }
  }

  if (mapa) {
    desenhar();
    botao.hidden = false;
    $("#opcao-falha").hidden = false;
    botao.addEventListener("click", enviar);
    let largura = L;
    const observador = new ResizeObserver(() => {
      if (mapa.clientWidth === largura) return;
      largura = mapa.clientWidth;
      viagem++;
      desenhar();
      if (botao.textContent === "Recomeçar") botao.textContent = "Enviar um pedido";
    });
    observador.observe(mapa);
  }

  /* ---------- As etapas da migração ---------- */

  const migracao = $("#migracao");
  const LEGENDAS = {
    antes: "Três serviços, três bancos, e o mesmo dado escrito de três jeitos.",
    durante: "Um proxy recebe as chamadas. Por trás dele, os dados são padronizados e passam para a base nova.",
    depois: "Um serviço e uma base. Quem usa continua chamando do mesmo jeito.",
  };
  migracao.addEventListener("change", (e) => {
    migracao.dataset.etapa = e.target.value;
    $("#legenda").textContent = LEGENDAS[e.target.value];
  });

  /* ---------- As abas do código (setas, Home e End) ---------- */

  const abas = $$('[role="tab"]');
  const abrir = (aba) => {
    for (const a of abas) {
      const ativa = a === aba;
      a.setAttribute("aria-selected", ativa);
      a.tabIndex = ativa ? 0 : -1;
      $(`#${a.getAttribute("aria-controls")}`).hidden = !ativa;
    }
  };
  $(".abas").hidden = false;
  abas.forEach((aba, i) => {
    aba.addEventListener("click", () => abrir(aba));
    aba.addEventListener("keydown", (e) => {
      const destino = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: abas.length - 1 }[e.key];
      if (destino === undefined) return;
      e.preventDefault();
      const proxima = abas[(destino + abas.length) % abas.length];
      abrir(proxima);
      proxima.focus();
    });
  });
  abrir(abas[0]);

  /* ---------- Copiar o e-mail ---------- */

  const copiar = $("#copiar");
  copiar.hidden = false;
  copiar.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("pedroaluz137@gmail.com");
      $("#copiado").textContent = "E-mail copiado.";
    } catch {
      $("#copiado").textContent = "Não deu para copiar por aqui. Selecione o endereço acima.";
    }
  });
}
