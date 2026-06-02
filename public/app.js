const view = document.querySelector("#view");
const metrics = document.querySelector("#metrics");
const eventLog = document.querySelector("#event-log");

let demo = null;
let route = location.hash.replace("#", "") || "instagram";
let toastTimer = null;

const formatter = new Intl.NumberFormat("es-ES");

function miles(value) {
  return `${formatter.format(value)} millas`;
}

function compact(value) {
  return formatter.format(value);
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Error de servidor");
  }
  return data;
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

async function loadDemo() {
  demo = await api("/api/demo");
  render();
}

function setRoute(nextRoute) {
  route = nextRoute;
  history.replaceState(null, "", `#${route}`);
  render();
}

function activeNav() {
  document.querySelectorAll("[data-route]").forEach((item) => {
    item.classList.toggle("active", item.dataset.route === route);
  });
}

function campaign() {
  return demo.campaigns[0];
}

function influencer() {
  return demo.influencer;
}

function fan() {
  return demo.fan;
}

function renderMetrics() {
  const current = campaign();
  const spent = current.poolTotal - current.poolRemaining;
  const progress = Math.max(0, Math.min(100, Math.round((spent / current.poolTotal) * 100)));
  metrics.innerHTML = [
    ["Millas repartidas", miles(spent)],
    ["Activacion pool", `${progress}%`],
    ["Wallet fan", miles(fan().wallet)],
  ]
    .map(
      ([label, value]) => `
        <div class="metric">
          <span>${label}</span>
          <strong>${value}</strong>
        </div>
      `,
    )
    .join("");
}

function renderEvents() {
  eventLog.innerHTML = demo.ledger
    .slice(0, 6)
    .map(
      (entry) => `
        <div class="event">
          <strong>+${entry.amount} millas</strong>
          <span>por ${labelForAction(entry.action)} - ${new Date(entry.createdAt).toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
          })}</span>
        </div>
      `,
    )
    .join("");
}

function labelForAction(action) {
  const labels = {
    welcome: "bienvenida",
    like: "like verificado",
    comment: "comentario",
    challenge: "reto fan",
  };
  return labels[action] || action;
}

function renderInstagram() {
  const current = campaign();
  const pro = influencer();
  view.innerHTML = `
    <div class="stack">
      <div class="beta-strip">
        <span>Beta privada</span>
        <strong>Campana verificada</strong>
      </div>

      <div class="post-card">
        <div class="profile-line">
          <div class="avatar">LV</div>
          <div>
            <strong>${pro.name}</strong>
            <span>${pro.handle} - colaboracion Travelgram</span>
          </div>
        </div>

        <div class="post-media concert-visual">
          <span class="media-kicker">Live rewards</span>
          <strong>${current.title}</strong>
        </div>

        <div class="row">
          <span class="pill">Miles drop activo</span>
          <strong>${miles(current.poolRemaining)}</strong>
        </div>

        <p class="muted">
          Participa desde Travelgram y acumula millas para viajar al proximo show.
        </p>

        <button class="btn full coral" type="button" data-action="use-travelgram">
          Quiero usar Travelgram
        </button>
      </div>

      <div class="campaign-card">
        <span class="eyebrow">Simulacion Instagram</span>
        <p class="muted">
          Entrada pensada para link en bio, story, anuncio o integracion permitida por Meta.
        </p>
      </div>
    </div>
  `;
}

function renderFan() {
  const current = campaign();
  const pro = influencer();
  view.innerHTML = `
    <div class="stack">
      <div class="hero-card">
        <span class="eyebrow">Fan app</span>
        <h1>Gana millas con tus creadores favoritos</h1>
        <p>${fan().name}, participa en campanas verificadas y acumula millas Travelgram.</p>
      </div>

      <div class="campaign-card">
        <div class="profile-line">
          <div class="avatar">LV</div>
          <div>
            <strong>${pro.name}</strong>
            <span>${compact(pro.followers)} seguidores - verificada</span>
          </div>
        </div>

        <h2>${current.title}</h2>
        <p class="muted">${current.subtitle}</p>

        <div class="route-card">
          <span>Madrid</span>
          <strong>MEX</strong>
          <span>Miami</span>
        </div>

        <ul class="reward-list">
          ${current.rewards
            .map((reward) => `<li><span>${reward.label}</span><strong>+${reward.miles}</strong></li>`)
            .join("")}
        </ul>

        <div class="action-grid">
          <button class="btn secondary" type="button" data-reward="like">Like</button>
          <button class="btn secondary" type="button" data-reward="comment">Comentar</button>
          <button class="btn secondary" type="button" data-reward="challenge">Reto</button>
        </div>
      </div>
    </div>
  `;
}

function renderInfluencer() {
  const current = campaign();
  const pro = influencer();
  view.innerHTML = `
    <div class="stack">
      <div class="hero-card">
        <span class="eyebrow">Panel influencer</span>
        <h1>Convierte fans en viajeros</h1>
        <p>Conecta Instagram, crea una campana y reparte millas desde un pool controlado.</p>
        <button class="btn secondary" type="button" data-action="join-influencer">
          ${pro.connectedInstagram ? "Instagram conectado" : "Conectar Instagram demo"}
        </button>
      </div>

      <div class="campaign-card">
        <div class="row">
          <strong>Campana activa</strong>
          <span class="pill">${current.status}</span>
        </div>
        <h2>${current.title}</h2>
        <div class="progress-card">
          <div class="row">
            <span>Pool utilizado</span>
            <strong>${Math.round(((current.poolTotal - current.poolRemaining) / current.poolTotal) * 100)}%</strong>
          </div>
          <div class="progress-track">
            <span style="width: ${Math.round(((current.poolTotal - current.poolRemaining) / current.poolTotal) * 100)}%"></span>
          </div>
        </div>
        <ul class="stat-list">
          <li><span>Likes</span><strong>${compact(current.likes)}</strong></li>
          <li><span>Comentarios</span><strong>${compact(current.comments)}</strong></li>
          <li><span>Compartidos / retos</span><strong>${compact(current.shares)}</strong></li>
          <li><span>Pool restante</span><strong>${miles(current.poolRemaining)}</strong></li>
        </ul>
      </div>

      <form class="form-card stack" data-form="campaign">
        <strong>Nueva campana demo</strong>
        <div class="field">
          <label for="title">Titulo</label>
          <input id="title" name="title" value="Promo especial para fans VIP" />
        </div>
        <div class="field">
          <label for="poolTotal">Pool de millas</label>
          <input id="poolTotal" name="poolTotal" type="number" value="100000" />
        </div>
        <button class="btn full" type="submit">Crear campana</button>
      </form>
    </div>
  `;
}

function renderWallet() {
  view.innerHTML = `
    <div class="stack">
      <div class="wallet-balance">
        <span>Wallet Travelgram</span>
        <strong>${miles(fan().wallet)}</strong>
        <small>Saldo beta acumulado por acciones verificadas</small>
      </div>

      <div class="stack">
        ${demo.ledger
          .map(
            (entry) => `
              <div class="wallet-row">
                <div>
                  <strong>${labelForAction(entry.action)}</strong>
                  <small>${entry.status} - ${new Date(entry.createdAt).toLocaleString("es-ES")}</small>
                </div>
                <strong>+${entry.amount}</strong>
              </div>
            `,
          )
          .join("")}
      </div>
    </div>
  `;
}

async function handleClick(event) {
  const actionButton = event.target.closest("[data-action]");
  const rewardButton = event.target.closest("[data-reward]");
  const routeButton = event.target.closest("[data-route]");

  if (routeButton) {
    event.preventDefault();
    setRoute(routeButton.dataset.route);
    return;
  }

  if (actionButton?.dataset.action === "use-travelgram") {
    await api("/api/use-travelgram", { method: "POST" });
    await loadDemo();
    showToast("Travelgram activado para esta campana.");
    setRoute("fan");
    return;
  }

  if (actionButton?.dataset.action === "join-influencer") {
    const result = await api("/api/join-influencer", { method: "POST" });
    await loadDemo();
    showToast(result.message);
    return;
  }

  if (rewardButton) {
    const result = await api("/api/action", {
      method: "POST",
      body: JSON.stringify({
        campaignId: campaign().id,
        action: rewardButton.dataset.reward,
      }),
    });
    await loadDemo();
    showToast(result.message);
  }
}

async function handleSubmit(event) {
  const form = event.target.closest("[data-form='campaign']");
  if (!form) return;
  event.preventDefault();
  const formData = new FormData(form);
  const result = await api("/api/campaign", {
    method: "POST",
    body: JSON.stringify(Object.fromEntries(formData)),
  });
  await loadDemo();
  showToast(`Campana creada: ${result.campaign.title}`);
}

function render() {
  if (!demo) return;
  activeNav();
  const renderers = {
    instagram: renderInstagram,
    fan: renderFan,
    influencer: renderInfluencer,
    wallet: renderWallet,
  };
  (renderers[route] || renderInstagram)();
  renderMetrics();
  renderEvents();
}

document.addEventListener("click", (event) => {
  handleClick(event).catch((error) => showToast(error.message));
});

document.addEventListener("submit", (event) => {
  handleSubmit(event).catch((error) => showToast(error.message));
});

window.addEventListener("hashchange", () => {
  route = location.hash.replace("#", "") || "instagram";
  render();
});

loadDemo().catch((error) => {
  view.innerHTML = `<div class="campaign-card"><strong>No se pudo cargar la demo</strong><p>${error.message}</p></div>`;
});
