// ============================================================
//  CORS Middleware
//  Allows the frontend (browser) to talk to this API server
//  "Bridging the Synaptic Gap" — Client ↔ Server
// ============================================================

const cors = (req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight OPTIONS requests
  if (req.method === 'OPTIONS') {
    return res.status(204).send();
  }

  next();
};

module.exports = cors;
