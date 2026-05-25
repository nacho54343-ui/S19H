const { getSnapshot, send } = require("./_travelgram");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    send(res, 405, { ok: false, message: "Metodo no permitido." });
    return;
  }

  send(res, 200, await getSnapshot());
};
