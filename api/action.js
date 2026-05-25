const { createRewardedAction, readBody, send } = require("./_travelgram");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    send(res, 405, { ok: false, message: "Metodo no permitido." });
    return;
  }

  try {
    const body = await readBody(req);
    const { fan, campaign, transaction, reward } = await createRewardedAction(body);
    send(res, 200, {
      ok: true,
      message: `Has ganado ${reward.miles} millas.`,
      fan,
      campaign,
      transaction,
    });
  } catch (error) {
    send(res, 400, { ok: false, message: error.message });
  }
};
