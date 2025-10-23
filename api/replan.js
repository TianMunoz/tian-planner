module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Asegura que tengas el body como objeto (por si llega stringificado)
  let body = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
  } catch (e) {
    body = {};
  }

  // Verificación de monday (challenge)
  if (body && body.challenge) {
    return res.status(200).json({ challenge: body.challenge });
  }

  // Aquí llegará el click real del botón
  console.log('Webhook recibido:', body);

  // TODO: luego aquí leerás boardId/itemId, calendar, etc.
  return res.status(200).json({ ok: true });
};
