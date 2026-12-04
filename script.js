document.addEventListener("DOMContentLoaded", () => {
  const foto = document.getElementById("foto");
  const usarAvatar = () => {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="256" height="384" viewBox="0 0 256 384">
        <rect width="256" height="384" fill="#6C001B"/>
        <circle cx="128" cy="148" r="48" fill="#FAF9F7"/>
        <path d="M40 384c8-78 44-120 88-120s80 42 88 120z" fill="#FAF9F7"/>
      </svg>`;
    foto.src = "data:image/svg+xml;utf8," + encodeURIComponent(svg);
    foto.removeAttribute("srcset");
  };
  foto.addEventListener("error", usarAvatar, { once: true });
  if (foto.complete && foto.naturalWidth === 0) usarAvatar();

  const barra = document.getElementById("progresso");
  const botaoTopo = document.getElementById("topoBtn");
  const aoRolar = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    botaoTopo.classList.toggle("mostrar", window.scrollY > 500);
  };
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();
  botaoTopo.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const btnTema = document.getElementById("btnTema");
  const raiz = document.documentElement;
  const themeColor = document.getElementById("themeColor");
  const aplicarTema = (tema) => {
    const escuro = tema === "escuro";
    if (escuro) raiz.setAttribute("data-tema", "escuro");
    else raiz.removeAttribute("data-tema");
    btnTema.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
    if (themeColor) themeColor.setAttribute("content", escuro ? "#121413" : "#FAF9F7");
  };
  const temaSalvo = localStorage.getItem("tema") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro");
  aplicarTema(temaSalvo);
  btnTema.addEventListener("click", () => {
    const novo = raiz.getAttribute("data-tema") === "escuro" ? "claro" : "escuro";
    localStorage.setItem("tema", novo);
    aplicarTema(novo);
  });

  const menu = document.getElementById("menu");
  const btnMenu = document.getElementById("btnMenu");
  const fecharMenu = () => {
    menu.classList.remove("aberto");
    btnMenu.setAttribute("aria-expanded", "false");
    btnMenu.setAttribute("aria-label", "Abrir menu");
  };
  btnMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    btnMenu.setAttribute("aria-expanded", aberto ? "true" : "false");
    btnMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fecharMenu));

  const motionReduzida = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => {
    if (motionReduzida) el.classList.add("visivel");
    else observador.observe(el);
  });

  const links = document.querySelectorAll(".menu a");
  const secoes = document.querySelectorAll("main section");
  const obsSecao = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle("ativo", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  secoes.forEach((s) => obsSecao.observe(s));

  window.addEventListener("beforeprint", () => {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visivel"));
  });

  const toast = document.getElementById("toast");
  let toastTimer = 0;
  const mostrarToast = (mensagem) => {
    toast.textContent = mensagem;
    toast.classList.add("mostrar");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("mostrar"), 2200);
  };

  const copiarPeloCampo = (texto) => {
    const area = document.createElement("textarea");
    area.value = texto;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok ? Promise.resolve() : Promise.reject();
  };

  const copiarTexto = (texto) => {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto).catch(() => copiarPeloCampo(texto));
    }
    return copiarPeloCampo(texto);
  };

  document.querySelectorAll("[data-copiar]").forEach((botao) => {
    botao.addEventListener("click", () => {
      copiarTexto(botao.dataset.copiar)
        .then(() => mostrarToast("E-mail copiado"))
        .catch(() => mostrarToast("Não foi possível copiar o e-mail"));
    });
  });

  document.getElementById("btnImprimir").addEventListener("click", () => window.print());
  document.getElementById("ano").textContent = new Date().getFullYear();
});
