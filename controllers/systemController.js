import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const getRoot = (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
};

export const getHealth = (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
};

export const getHello = (req, res) => {
  res.json({
    message: 'Hello from Express.js!',
    version: '1.0.0'
  });
};


