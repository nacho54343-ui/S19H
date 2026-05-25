import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const PORT = 3000;
const PUBLIC_DIR = path.join(nodeRepl.cwd, "public");

const state = globalThis.travelgramState || {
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

globalThis.travelgramState = state;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
};

function loadEnvFile() {
  const envPath = path.join(nodeRepl.cwd, ".env.local");
  if (!fs.existsSync(envPath)) return {};
  return Object.fromEntries(
    fs
      .readFileSync(envPath, "utf8")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#") && line.includes("="))
      .map((line) => {
        const [key, ...rest] = line.split("=");
        return [key, rest.join("=")];
      }),
  );
}

const env = loadEnvFile();
const SUPABASE_URL = env.SUPABASE_URL;
const SUPABASE_ANON_KEY = env.SUPABASE_ANON_KEY;
const supabaseReady = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

async function supabaseRequest(resource, options = {}) {
  if (!supabaseReady) {
    throw new Error("Supabase no configurado.");
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/${resource}`, {
    ...options,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Supabase ${response.status}: ${text}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

function toUser(row) {
  return {
    id: row.id,
    role: row.role,
    name: row.name,
    handle: row.handle,
    country: row.country,
    followers: row.followers,
    wallet: row.wallet,
    verified: row.verified,
    connectedInstagram: row.connected_instagram,
    joinedCampaigns: row.joined_campaigns || [],
  };
}

function toCampaign(row) {
  return {
    id: row.id,
    influencerId: row.influencer_id,
    sponsor: row.sponsor,
    title: row.title,
    subtitle: row.subtitle,
    location: row.location,
    image: row.image,
    poolTotal: row.pool_total,
    poolRemaining: row.pool_remaining,
    likes: row.likes,
    comments: row.comments,
    shares: row.shares,
    status: row.status,
    rewards: (row.reward_rules || []).map((reward) => ({
      action: reward.action,
      label: reward.label,
      miles: reward.miles,
    })),
  };
}

function toLedger(row) {
  return {
    id: row.id,
    userId: row.user_id,
    campaignId: row.campaign_id,
    action: row.action,
    amount: row.amount,
    status: row.status,
    createdAt: row.created_at,
  };
}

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
  const fan = getFan();
  return {
    influencer: getInfluencer(),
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

async function buildSupabaseSnapshot() {
  const [fans, influencers, campaigns, ledger] = await Promise.all([
    supabaseRequest("travelgram_users?role=eq.fan&limit=1"),
    supabaseRequest("travelgram_users?role=eq.influencer&limit=1"),
    supabaseRequest("campaigns?select=*,reward_rules(*)&order=created_at.desc"),
    supabaseRequest(
      "ledger_transactions?user_id=eq.fan-001&order=created_at.desc",
    ),
  ]);

  if (!fans[0] || !influencers[0] || !campaigns[0]) {
    throw new Error("Supabase no tiene datos demo iniciales.");
  }

  return {
    influencer: toUser(influencers[0]),
    fan: toUser(fans[0]),
    campaigns: campaigns.map(toCampaign),
    ledger: ledger.map(toLedger),
    source: "supabase",
  };
}

async function getSnapshot() {
  try {
    return await buildSupabaseSnapshot();
  } catch (error) {
    return { ...buildSnapshot(), source: "memory", supabaseError: error.message };
  }
}

async function updateInfluencer() {
  try {
    const rows = await supabaseRequest("travelgram_users?id=eq.influencer-001", {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({
        verified: true,
        connected_instagram: true,
      }),
    });
    return toUser(rows[0]);
  } catch {
    const influencer = getInfluencer();
    influencer.verified = true;
    influencer.connectedInstagram = true;
    return influencer;
  }
}

async function connectFanToCampaign() {
  try {
    const snapshot = await buildSupabaseSnapshot();
    const fan = snapshot.fan;
    const campaign = snapshot.campaigns[0];
    const joinedCampaigns = Array.from(new Set([...fan.joinedCampaigns, campaign.id]));
    const rows = await supabaseRequest("travelgram_users?id=eq.fan-001", {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({ joined_campaigns: joinedCampaigns }),
    });
    return { fan: toUser(rows[0]), campaign };
  } catch {
    const fan = getFan();
    const campaign = state.campaigns[0];
    if (!fan.joinedCampaigns.includes(campaign.id)) {
      fan.joinedCampaigns.push(campaign.id);
    }
    return { fan, campaign };
  }
}

async function createRewardedAction(body) {
  try {
    const snapshot = await buildSupabaseSnapshot();
    const fan = snapshot.fan;
    const campaign = snapshot.campaigns.find((item) => item.id === body.campaignId);
    if (!campaign) throw new Error("Campana no encontrada.");

    const reward = getReward(campaign, body.action);
    if (!reward) throw new Error("Accion no valida.");
    if (campaign.poolRemaining < reward.miles) throw new Error("Pool de millas agotado.");

    const updatedCampaign = {
      pool_remaining: campaign.poolRemaining - reward.miles,
      likes: campaign.likes + (body.action === "like" ? 1 : 0),
      comments: campaign.comments + (body.action === "comment" ? 1 : 0),
      shares: campaign.shares + (body.action === "challenge" ? 1 : 0),
    };
    const transaction = {
      id: `tx-${crypto.randomUUID()}`,
      user_id: fan.id,
      campaign_id: campaign.id,
      action: body.action,
      amount: reward.miles,
      status: "approved",
      created_at: new Date().toISOString(),
    };

    const [campaignRows, fanRows, txRows] = await Promise.all([
      supabaseRequest(`campaigns?id=eq.${campaign.id}`, {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(updatedCampaign),
      }),
      supabaseRequest(`travelgram_users?id=eq.${fan.id}`, {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ wallet: fan.wallet + reward.miles }),
      }),
      supabaseRequest("ledger_transactions", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(transaction),
      }),
    ]);

    return {
      fan: toUser(fanRows[0]),
      campaign: toCampaign({ ...campaignRows[0], reward_rules: campaign.rewards }),
      transaction: toLedger(txRows[0]),
      reward,
    };
  } catch (error) {
    const fan = getFan();
    const campaign = state.campaigns.find((item) => item.id === body.campaignId);
    if (!campaign) throw new Error("Campana no encontrada.");

    const reward = getReward(campaign, body.action);
    if (!reward) throw new Error("Accion no valida.");
    if (campaign.poolRemaining < reward.miles) throw new Error("Pool de millas agotado.");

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
    return { fan, campaign, transaction, reward };
  }
}

async function createCampaign(body) {
  try {
    const poolTotal = Number(body.poolTotal || 100000);
    const id = `campaign-${crypto.randomUUID()}`;
    const campaignPayload = {
      id,
      influencer_id: "influencer-001",
      sponsor: body.sponsor || "Travelgram Miles",
      title: body.title || "Nueva campana Travelgram",
      subtitle: body.subtitle || "Campana creada desde el panel influencer.",
      location: body.location || "Global",
      image: "travel",
      pool_total: poolTotal,
      pool_remaining: poolTotal,
      likes: 0,
      comments: 0,
      shares: 0,
      status: "active",
    };
    const rewardPayload = [
      { campaign_id: id, action: "like", label: "Like verificado", miles: Number(body.likeMiles || 1) },
      { campaign_id: id, action: "comment", label: "Comentario valido", miles: Number(body.commentMiles || 5) },
      { campaign_id: id, action: "challenge", label: "Reto fan", miles: Number(body.challengeMiles || 100) },
    ];

    const [campaignRows, rewardRows] = await Promise.all([
      supabaseRequest("campaigns", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(campaignPayload),
      }),
      supabaseRequest("reward_rules", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(rewardPayload),
      }),
    ]);

    return toCampaign({ ...campaignRows[0], reward_rules: rewardRows });
  } catch {
    const influencer = getInfluencer();
    const poolTotal = Number(body.poolTotal || 100000);
    const campaign = {
      id: `campaign-${crypto.randomUUID()}`,
      influencerId: influencer.id,
      sponsor: body.sponsor || "Travelgram Miles",
      title: body.title || "Nueva campana Travelgram",
      subtitle: body.subtitle || "Campana creada desde el panel influencer.",
      location: body.location || "Global",
      image: "travel",
      poolTotal,
      poolRemaining: poolTotal,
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
    return campaign;
  }
}

async function handleApi(req, res) {
  if (req.method === "GET" && req.url === "/api/demo") {
    sendJson(res, 200, await getSnapshot());
    return;
  }

  if (req.method === "POST" && req.url === "/api/join-influencer") {
    const influencer = await updateInfluencer();
    sendJson(res, 200, {
      ok: true,
      message: "Instagram conectado en modo demo.",
      influencer,
    });
    return;
  }

  if (req.method === "POST" && req.url === "/api/use-travelgram") {
    const { fan, campaign } = await connectFanToCampaign();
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
    const { fan, campaign, transaction, reward } = await createRewardedAction(body);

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
    const campaign = await createCampaign(body);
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

if (!globalThis.travelgramServer) {
  globalThis.travelgramServer = http.createServer(async (req, res) => {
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

  await new Promise((resolve) => {
    globalThis.travelgramServer.listen(PORT, resolve);
  });
}

nodeRepl.write(`Travelgram demo running at http://localhost:${PORT}`);
