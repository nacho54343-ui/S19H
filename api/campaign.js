const { createCampaign, readBody, send } = require("./_travelgram");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    send(res, 405, { ok: false, message: "Metodo no permitido." });
    return;
  }

  try {
    const body = await readBody(req);
    const campaign = await createCampaign(body);
    send(res, 201, { ok: true, campaign });
  } catch (error) {
    send(res, 400, { ok: false, message: error.message });
  }
};
