const { joinInfluencer, send } = require("./_travelgram");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    send(res, 405, { ok: false, message: "Metodo no permitido." });
    return;
  }

  const influencer = await joinInfluencer();
  send(res, 200, {
    ok: true,
    message: "Instagram conectado en modo demo.",
    influencer,
  });
};
