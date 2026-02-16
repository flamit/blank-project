const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'trades.json');

async function ensureFile() {
  try {
    await fs.promises.access(DB_FILE);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await fs.promises.writeFile(DB_FILE, '[]', 'utf8');
    } else {
      throw err;
    }
  }
}

async function readTrades() {
  await ensureFile();
  const data = await fs.promises.readFile(DB_FILE, 'utf8');
  try {
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeTrades(trades) {
  await fs.promises.writeFile(DB_FILE, JSON.stringify(trades, null, 2), 'utf8');
}

async function addTrade(trade) {
  const trades = await readTrades();
  trades.unshift(trade);
  await writeTrades(trades);
  return trade;
}

module.exports = {
  getTrades: readTrades,
  addTrade,
};
