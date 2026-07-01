const { kv } = require('@vercel/kv');

const EXPECTED_AMOUNT = 149000;
const ORDER_CODE_RE = /SKS ?([A-Z0-9]{6})/i;
const ORDER_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, message: 'Method not allowed' });
    return;
  }

  const expectedAuth = `Apikey ${process.env.SEPAY_API_KEY || ''}`;
  const gotAuth = req.headers['authorization'] || '';
  if (!process.env.SEPAY_API_KEY || gotAuth !== expectedAuth) {
    res.status(401).json({ success: false, message: 'Unauthorized' });
    return;
  }

  const payload = req.body || {};

  if (payload.transferType !== 'in') {
    res.status(200).json({ success: true, matched: false, reason: 'not_incoming' });
    return;
  }

  const content = String(payload.content || payload.description || '');
  const match = content.match(ORDER_CODE_RE);
  const amount = Number(payload.transferAmount || 0);

  if (!match) {
    res.status(200).json({ success: true, matched: false, reason: 'no_order_code' });
    return;
  }

  if (amount < EXPECTED_AMOUNT) {
    res.status(200).json({ success: true, matched: false, reason: 'amount_too_low' });
    return;
  }

  const orderCode = match[1].toUpperCase();

  await kv.set(
    `order:${orderCode}`,
    {
      paid: true,
      amount,
      transactionDate: payload.transactionDate || null,
      referenceCode: payload.referenceCode || null,
      gateway: payload.gateway || null,
      content
    },
    { ex: ORDER_TTL_SECONDS }
  );

  res.status(200).json({ success: true, matched: true, orderCode });
};
