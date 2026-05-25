const { send, useTravelgram } = require("./_travelgram");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    send(res, 405, { ok: false, message: "Metodo no permitido." });
    return;
  }

  const { fan, campaign } = await useTravelgram();
  send(res, 200, {
    ok: true,
    message: "Fan conectado a Travelgram.",
    fan,
    campaign,
  });
};
