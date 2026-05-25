// ============================================================
//  Request Logger Middleware
//  Logs every incoming request: method, path, timestamp
// ============================================================

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method    = req.method.padEnd(6);
  const url       = req.originalUrl;

  // Log the incoming request
  console.log(`[${timestamp}] ${method} ${url}`);

  // Hook into res.finish to log the response status code
  res.on('finish', () => {
    const status = res.statusCode;
    const color  = status >= 500 ? '31' : status >= 400 ? '33' : '32'; // red / yellow / green
    console.log(`[${timestamp}] ${method} ${url} → \x1b[${color}m${status}\x1b[0m`);
  });

  next();
};

module.exports = logger;
