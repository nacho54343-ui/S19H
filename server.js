const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT || 3000);
const PUBLIC_DIR = path.join(__dirname, "public");

const state = {
  users: [
    {
      id: "fan-001",
      role: "fan",
      name: "Nadia",
      handle: "@nadiatravel",
      country: "Espana",
      wallet: 1240,
      joinedCampaigns: ["campaign-001"],
    },
    {
      id: "influencer-001",
      role: "influencer",
      name: "Luna Vega",
      handle: "@lunavega.music",
      country: "Global",
      followers: 18400000,
      wallet: 500000,
      verified: true,
    },
  ],
  campaigns: [
    {
      id: "campaign-001",
      influencerId: "influencer-001",
      sponsor: "Travelgram Miles",
      title: "Gana millas para mi proximo concierto",
      subtitle: "Participa desde Travelgram y desbloquea recompensas de viaje.",
      location: "Madrid, Mexico City, Miami",
      image: "concert",
      poolTotal: 500000,
      poolRemaining: 438920,
      likes: 61240,
      comments: 15880,
      shares: 8420,
      status: "active",
      rewards: [
        { action: "like", label: "Like verificado", miles: 1 },
        { action: "comment", label: "Comentario valido", miles: 5 },
        { action: "challenge", label: "Reto fan", miles: 100 },
      ],
    },
  ],
  ledger: [
    {
      id: "tx-001",
      userId: "fan-001",
      campaignId: "campaign-001",
      action: "welcome",
      amount: 1200,
      status: "approved",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "tx-002",
      userId: "fan-001",
      campaignId: "campaign-001",
      action: "like",
      amount: 40,
      status: "approved",
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
  ],
};

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
};

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(error);
      }
    });
  });
}

function getInfluencer() {
  return state.users.find((user) => user.role === "influencer");
}

function getFan() {
  return state.users.find((user) => user.role === "fan");
}

function buildSnapshot() {
  const influencer = getInfluencer();
  const fan = getFan();
  return {
    influencer,
    fan,
    campaigns: state.campaigns,
    ledger: state.ledger
      .filter((entry) => entry.userId === fan.id)
      .slice()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  };
}

function getReward(campaign, action) {
  return campaign.rewards.find((reward) => reward.action === action);
}

async function handleApi(req, res) {
  if (req.method === "GET" && req.url === "/api/demo") {
    sendJson(res, 200, buildSnapshot());
    return;
  }

  if (req.method === "POST" && req.url === "/api/join-influencer") {
    const influencer = getInfluencer();
    influencer.verified = true;
    influencer.connectedInstagram = true;
    sendJson(res, 200, {
      ok: true,
      message: "Instagram conectado en modo demo.",
      influencer,
    });
    return;
  }

  if (req.method === "POST" && req.url === "/api/use-travelgram") {
    const fan = getFan();
    const campaign = state.campaigns[0];
    if (!fan.joinedCampaigns.includes(campaign.id)) {
      fan.joinedCampaigns.push(campaign.id);
    }
    sendJson(res, 200, {
      ok: true,
      message: "Fan conectado a Travelgram.",
      fan,
      campaign,
    });
    return;
  }

  if (req.method === "POST" && req.url === "/api/action") {
    const body = await readBody(req);
    const fan = getFan();
    const campaign = state.campaigns.find((item) => item.id === body.campaignId);
    if (!campaign) {
      sendJson(res, 404, { ok: false, message: "Campana no encontrada." });
      return;
    }

    const reward = getReward(campaign, body.action);
    if (!reward) {
      sendJson(res, 400, { ok: false, message: "Accion no valida." });
      return;
    }

    if (campaign.poolRemaining < reward.miles) {
      sendJson(res, 409, { ok: false, message: "Pool de millas agotado." });
      return;
    }

    campaign.poolRemaining -= reward.miles;
    if (body.action === "like") campaign.likes += 1;
    if (body.action === "comment") campaign.comments += 1;
    if (body.action === "challenge") campaign.shares += 1;
    fan.wallet += reward.miles;

    const transaction = {
      id: `tx-${crypto.randomUUID()}`,
      userId: fan.id,
      campaignId: campaign.id,
      action: body.action,
      amount: reward.miles,
      status: "approved",
      createdAt: new Date().toISOString(),
    };
    state.ledger.push(transaction);

    sendJson(res, 200, {
      ok: true,
      message: `Has ganado ${reward.miles} millas.`,
      fan,
      campaign,
      transaction,
    });
    return;
  }

  if (req.method === "POST" && req.url === "/api/campaign") {
    const body = await readBody(req);
    const influencer = getInfluencer();
    const campaign = {
      id: `campaign-${crypto.randomUUID()}`,
      influencerId: influencer.id,
      sponsor: body.sponsor || "Travelgram Miles",
      title: body.title || "Nueva campana Travelgram",
      subtitle: body.subtitle || "Campana creada desde el panel influencer.",
      location: body.location || "Global",
      image: "travel",
      poolTotal: Number(body.poolTotal || 100000),
      poolRemaining: Number(body.poolTotal || 100000),
      likes: 0,
      comments: 0,
      shares: 0,
      status: "active",
      rewards: [
        { action: "like", label: "Like verificado", miles: Number(body.likeMiles || 1) },
        { action: "comment", label: "Comentario valido", miles: Number(body.commentMiles || 5) },
        { action: "challenge", label: "Reto fan", miles: Number(body.challengeMiles || 100) },
      ],
    };
    state.campaigns.unshift(campaign);
    sendJson(res, 201, { ok: true, campaign });
    return;
  }

  sendJson(res, 404, { ok: false, message: "Endpoint no encontrado." });
}

function serveStatic(req, res) {
  const cleanUrl = decodeURIComponent(req.url.split("?")[0]);
  const requestedPath = cleanUrl === "/" ? "/index.html" : cleanUrl;
  const filePath = path.normalize(path.join(PUBLIC_DIR, requestedPath));

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      fs.readFile(path.join(PUBLIC_DIR, "index.html"), (fallbackError, fallback) => {
        if (fallbackError) {
          res.writeHead(404);
          res.end("Not found");
          return;
        }
        res.writeHead(200, { "Content-Type": mimeTypes[".html"] });
        res.end(fallback);
      });
      return;
    }

    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.url.startsWith("/api/")) {
      await handleApi(req, res);
      return;
    }
    serveStatic(req, res);
  } catch (error) {
    sendJson(res, 500, { ok: false, message: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`Travelgram demo running at http://localhost:${PORT}`);
});
