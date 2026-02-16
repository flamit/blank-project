const express = require('express');
const crypto = require('crypto');
const { addTrade, getTrades } = require('./store');

const app = express();
const port = process.env.PORT || 4000;
const webhookToken = process.env.TRADINGVIEW_WEBHOOK_TOKEN || null;

app.use(express.json());

function generateId() {
  if (typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return crypto.randomBytes(16).toString('hex');
}

app.post('/webhooks/tradingview', async (req, res, next) => {
  try {
    if (webhookToken) {
      const suppliedToken = req.header('x-tradingview-token') || req.query.token;
      if (!suppliedToken || suppliedToken !== webhookToken) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
    }

    const payload = req.body;
    if (!payload || typeof payload !== 'object') {
      return res.status(400).json({ error: 'Invalid JSON payload' });
    }

    const now = new Date();

    const trade = {
      id: generateId(),
      receivedAt: now.toISOString(),
      symbol: payload.symbol || payload.ticker || payload.tickerid || null,
      side: payload.side || payload.action || payload.order_action || null,
      price: payload.price != null ? Number(payload.price) : (payload.close != null ? Number(payload.close) : null),
      qty: payload.qty != null ? Number(payload.qty) : (payload.quantity != null ? Number(payload.quantity) : null),
      strategy: payload.strategy || payload.strategy_name || payload.strategyId || null,
      comment: payload.comment || payload.strategy_comment || null,
      payload,
    };

    await addTrade(trade);

    return res.status(201).json({ ok: true, tradeId: trade.id });
  } catch (err) {
    next(err);
  }
});

app.get('/api/trades', async (req, res, next) => {
  try {
    const trades = await getTrades();
    res.json(trades);
  } catch (err) {
    next(err);
  }
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`TradingView webhook server listening on port ${port}`);
});
