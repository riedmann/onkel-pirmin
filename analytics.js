// Google Analytics nur nach Zustimmung (DSGVO).
// Die Wahl wird im Browser gespeichert; ein Link mit data-consent öffnet das Banner wieder.
{
  const GA_ID = "G-NZDM3XPCFQ";
  const KEY = "pirmin-consent";

  const get = () => {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  };
  const set = (v) => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
  };

  let loaded = false;
  const loadGA = () => {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      dataLayer.push(arguments);
    };
    gtag("js", new Date());
    gtag("config", GA_ID);
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  };

  const dropCookies = () => {
    const host = location.hostname;
    for (const c of document.cookie.split(";")) {
      const name = c.split("=")[0].trim();
      if (name.startsWith("_ga")) {
        for (const d of ["", host, "." + host]) {
          document.cookie =
            name + "=; Max-Age=0; path=/" + (d ? "; domain=" + d : "");
        }
      }
    }
  };

  const css = `
.consent{position:fixed;z-index:50;left:50%;bottom:16px;transform:translateX(-50%);
 width:min(560px,calc(100% - 24px));display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;
 padding:16px 18px;background:rgba(18,10,5,.94);backdrop-filter:blur(8px);color:#f3ebe0;
 border:1px solid rgba(243,235,224,.22);box-shadow:0 18px 50px rgba(0,0,0,.6);
 font:15px/1.5 "Courier Prime","Courier New",monospace;text-transform:none}
.consent p{margin:0;flex:1 1 260px}
.consent a{color:inherit;text-decoration-color:#d9772e;text-underline-offset:3px}
.consent .btns{display:flex;gap:10px}
.consent button{font:16px "Special Elite","Courier New",monospace;min-height:44px;padding:8px 18px;cursor:pointer;
 border:1px solid rgba(243,235,224,.35);background:transparent;color:#f3ebe0}
.consent button.yes{background:#d9772e;border-color:#d9772e;color:#120a05}
.consent button:focus-visible{outline:2px dashed #d9772e;outline-offset:3px}`;

  let box;
  const show = () => {
    if (box) return;
    if (!document.getElementById("consent-css")) {
      const st = document.createElement("style");
      st.id = "consent-css";
      st.textContent = css;
      document.head.appendChild(st);
    }
    const base = location.pathname.endsWith("epk.html") ? "index.html" : "";
    box = document.createElement("div");
    box.className = "consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Zustimmung zu Statistik");
    box.innerHTML =
      '<p>Dörf i zähla, wer do vorbischaut? Mit Google Analytics, nur wenn du jo seisch. <a href="' +
      base +
      '#datenschutz">Mehr dazu</a></p>' +
      '<div class="btns"><button type="button" class="no">Na</button><button type="button" class="yes">Jo</button></div>';
    box.querySelector(".yes").addEventListener("click", () => {
      set("yes");
      hide();
      loadGA();
    });
    box.querySelector(".no").addEventListener("click", () => {
      set("no");
      hide();
      dropCookies();
    });
    document.body.appendChild(box);
  };
  const hide = () => {
    if (box) box.remove();
    box = null;
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-consent]");
    if (!a) return;
    e.preventDefault();
    show();
  });

  const v = get();
  if (v === "yes") loadGA();
  else if (v !== "no") show();
}
