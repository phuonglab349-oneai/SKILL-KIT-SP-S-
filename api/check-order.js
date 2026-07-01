const { kv } = require('@vercel/kv');

const ORDER_CODE_RE = /^[A-Z0-9]{6}$/;

module.exports = async (req, res) => {
  const code = String(req.query.code || '').toUpperCase();

  if (!ORDER_CODE_RE.test(code)) {
    res.status(400).json({ paid: false, message: 'Invalid order code' });
    return;
  }

  const order = await kv.get(`order:${code}`);
  res.status(200).json({ paid: !!(order && order.paid), order: order || null });
};
