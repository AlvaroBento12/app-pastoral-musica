// Protótipo das páginas públicas da Música na Liturgia.
// Em produção, o Django calcula o Tempo litúrgico (RN14) no servidor; as páginas funcionam
// sem este arquivo. Aqui ele só simula o tempo, filtra a lista sem recarregar (textos.html),
// mostra o banner de cookies e a demonstração dos tempos. Cada parte só roda se a página a tiver.

(() => {
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const raiz = document.documentElement;

  // Períodos do ano litúrgico 2026–2027 (RN14). Páscoa em 28/03/2027.
  const PERIODOS = [
    ["advento", "2026-11-29", "2026-12-24"],
    ["natal", "2026-12-25", "2027-01-10"],
    ["comum", "2027-01-11", "2027-02-09"],
    ["quaresma", "2027-02-10", "2027-03-24"],
    ["triduo", "2027-03-25", "2027-03-25"],
    ["triduo-paixao", "2027-03-26", "2027-03-26"],
    ["triduo", "2027-03-27", "2027-03-27"],
    ["pascoa", "2027-03-28", "2027-05-16"],
    ["comum", "2027-05-17", "2027-11-27"],
    ["advento", "2027-11-28", "2027-12-24"],
  ];

  const TEMPOS = {
    advento: { nome: "Advento", em: "no Advento", cor: "roxa",
      itens: ["Os domingos do Advento não têm Glória: ele fica guardado para o Natal.",
              "Os instrumentos tocam com moderação, sem antecipar a alegria plena do Natal.",
              "Os cantos falam de espera e de preparação para a vinda do Senhor."] },
    natal: { nome: "Natal", em: "no Natal", cor: "branca",
      itens: ["O Glória volta a ser cantado, depois de ficar fora dos domingos do Advento.",
              "Os cantos falam do nascimento de Jesus e da sua manifestação a todos os povos.",
              "É tempo de festa: os instrumentos podem tocar com toda a força que a celebração pede."] },
    comum: { nome: "Tempo Comum", em: "no Tempo Comum", cor: "verde",
      itens: ["É a maior parte do ano: os domingos acompanham a vida e os ensinamentos de Jesus.",
              "O Glória é cantado aos domingos.",
              "Os cantos podem acompanhar as leituras de cada domingo."] },
    quaresma: { nome: "Quaresma", em: "na Quaresma", cor: "roxa",
      itens: ["O Aleluia não é cantado: a aclamação antes do Evangelho usa outro versículo.",
              "O Glória fica fora dos domingos, exceto nas solenidades e festas.",
              "Os instrumentos tocam só para sustentar o canto."] },
    triduo: { nome: "Tríduo Pascal", em: "no Tríduo Pascal", cor: "branca",
      itens: ["Da Missa da Ceia do Senhor, na Quinta-feira Santa, até a Vigília Pascal: os dias mais importantes do ano.",
              "Na Sexta-feira da Paixão não se celebra missa, e a cor do dia é o vermelho.",
              "Na Vigília Pascal, o Aleluia volta a ser cantado."] },
    "triduo-paixao": { nome: "Tríduo Pascal", em: "no Tríduo Pascal", cor: "vermelha",
      itens: ["Da Missa da Ceia do Senhor, na Quinta-feira Santa, até a Vigília Pascal: os dias mais importantes do ano.",
              "Na Sexta-feira da Paixão não se celebra missa, e a música acompanha o silêncio do dia.",
              "Na Vigília Pascal, o Aleluia volta a ser cantado."] },
    pascoa: { nome: "Páscoa", em: "na Páscoa", cor: "branca",
      itens: ["O Aleluia volta e é cantado com toda a força.",
              "São cinquenta dias de festa, do Domingo de Páscoa até Pentecostes.",
              "Os cantos falam da Ressurreição."] },
  };

  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const dia = (iso) => new Date(iso + "T12:00:00");
  const porExtenso = (d) => `${d.getDate()} de ${MESES[d.getMonth()]}`;
  const isoDe = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  const hoje = new Date();
  const hojeIso = isoDe(hoje);
  let indiceHoje = PERIODOS.findIndex(([, ini, fim]) => hojeIso >= ini && hojeIso <= fim);
  if (indiceHoje < 0) indiceHoje = 1; // fora da tabela do protótipo: mostra o Natal

  const campo = (nome) => $$(`[data-campo="${nome}"]`);
  const escreve = (nome, texto) => campo(nome).forEach((el) => { el.textContent = texto; });

  // ---------- Aplicar um tempo ----------
  function aplicar(indice) {
    const [id] = PERIODOS[indice];
    const t = TEMPOS[id];

    raiz.dataset.tempo = id;

    escreve("tempo-nome", t.nome);
    escreve("tempo-cor", t.cor);
    escreve("tempo-em", t.em);
    const ul = campo("tempo-itens")[0];
    if (ul) ul.replaceChildren(...t.itens.map((txt) => Object.assign(document.createElement("li"), { textContent: txt })));

    const dataMostrada = indice === indiceHoje ? hoje : dia(PERIODOS[indice][1]);
    escreve("hoje", porExtenso(dataMostrada));
    escreve("hoje-prefixo", indice === indiceHoje ? "Hoje," : "Exemplo:");

    $$(".demo button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ver === id)));
  }

  // ---------- Filtros (RF24.2) ----------
  const form = $(".filtros");
  const params = new URLSearchParams(location.search);
  function filtrar() {
    const parte = form.parte.value;
    const tempo = form.tempo.value;
    let n = 0;
    $$(".lista li").forEach((li) => {
      const ok = (!parte || li.dataset.parte === parte) && (!tempo || li.dataset.tempos.split(" ").includes(tempo));
      li.hidden = !ok;
      if (ok) n++;
    });
    campo("vazio")[0].hidden = n > 0;
    escreve("contagem", n === 1 ? "1 texto encontrado" : `${n} textos encontrados`);
    const url = new URL(location.href);
    parte ? url.searchParams.set("parte", parte) : url.searchParams.delete("parte");
    tempo ? url.searchParams.set("tempo", tempo) : url.searchParams.delete("tempo");
    history.replaceState(null, "", url);
  }
  if (form) {
    form.addEventListener("submit", (e) => { e.preventDefault(); filtrar(); });
    form.addEventListener("change", filtrar);
    if (params.get("parte")) form.parte.value = params.get("parte");
    if (params.get("tempo") && TEMPOS[params.get("tempo")]) form.tempo.value = params.get("tempo");
    // Vindo de "Cada canto tem a sua hora na missa": só os textos daquela parte, sem os filtros.
    const canto = [...form.parte.options].find((o) => o.value && o.value === params.get("canto"));
    if (canto) {
      $$(".lista li").forEach((li) => { li.hidden = li.dataset.parte !== canto.value; });
      const n = $$(".lista li:not([hidden])").length;
      campo("vazio")[0].hidden = n > 0;
      form.hidden = true;
      escreve("textos-titulo", canto.textContent);
      campo("canto-nota")[0].hidden = false;
      document.title = `${canto.textContent} · Música na Liturgia`;
      $$(".sumario a, .menu-movel a").forEach((a) => {
        a.toggleAttribute("aria-current", a.getAttribute("href") === "cantos.html");
        if (a.hasAttribute("aria-current")) a.setAttribute("aria-current", "page");
      });
    } else {
      filtrar();
    }
  }

  // ---------- Copiar link ----------
  const copiar = $('[data-acao="copiar"]');
  if (copiar) copiar.addEventListener("click", async () => {
    const rotulo = $("span", copiar);
    try {
      await navigator.clipboard.writeText(new URL("index.html", location.href).href);
      rotulo.textContent = "Link copiado. Agora é só colar no grupo";
    } catch {
      rotulo.textContent = "Não deu para copiar. Abra o texto e copie o endereço";
    }
  });

  // ---------- Cookies (RF26.1) ----------
  const banner = campo("cookies")[0];
  const escolha = localStorage.getItem("cookies-visitas");
  const mostrar = (sim) => { banner.hidden = !sim; document.body.classList.toggle("tem-aviso", sim); };
  if (!escolha) mostrar(true);
  $$("[data-cookie]").forEach((b) => b.addEventListener("click", () => {
    localStorage.setItem("cookies-visitas", b.dataset.cookie);
    mostrar(false);
  }));
  $('[data-acao="cookies"]').addEventListener("click", () => { mostrar(true); $("[data-cookie]", banner).focus({ preventScroll: true }); });

  // ---------- Menu do celular: fecha com Esc ou ao tocar fora ----------
  const menuMovel = $(".menu-movel");
  if (menuMovel) {
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menuMovel.open) { menuMovel.open = false; $("summary", menuMovel).focus(); } });
    document.addEventListener("click", (e) => { if (menuMovel.open && !menuMovel.contains(e.target)) menuMovel.open = false; });
  }

  // ---------- Demonstração dos tempos ----------
  const demo = campo("demo")[0];
  demo.hidden = false;
  $$("button", demo).forEach((b) => b.addEventListener("click", () => {
    const i = b.dataset.ver === PERIODOS[indiceHoje][0] ? indiceHoje : PERIODOS.findIndex(([id]) => id === b.dataset.ver);
    aplicar(i);
    const url = new URL(location.href);
    url.searchParams.set("ver", b.dataset.ver);
    history.replaceState(null, "", url);
    try { sessionStorage.setItem("ver", b.dataset.ver); } catch {}
  }));

  let ver = params.get("ver");
  try { if (!ver) ver = sessionStorage.getItem("ver"); } catch {}
  const iVer = ver && TEMPOS[ver] ? PERIODOS.findIndex(([id]) => id === ver) : -1;
  aplicar(iVer >= 0 ? iVer : indiceHoje);
})();
