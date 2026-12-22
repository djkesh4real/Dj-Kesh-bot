require('dotenv').config();

const pino = require('pino');
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion
} = require('@whiskeysockets/baileys');
const { handleMessage } = require('./lib/handler');

const logger = pino({ level: process.env.LOG_LEVEL || 'info' });
let reconnecting = false;

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth_info');
  let version;
  try {
    ({ version } = await fetchLatestBaileysVersion());
  } catch (error) {
    logger.warn({ err: error }, 'Could not fetch latest WhatsApp version; using library default.');
  }

  const sock = makeWASocket({
    ...(version ? { version } : {}),
    auth: state,
    logger,
    printQRInTerminal: false,
    browser: ['Dj Kesh', 'Chrome', '1.0.0'],
    markOnlineOnConnect: false,
    syncFullHistory: false
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', async ({ connection, lastDisconnect }) => {
    if (connection === 'connecting') logger.info('Connecting to WhatsApp...');
    if (connection === 'open') {
      reconnecting = false;
      logger.info('Dj Kesh is connected.');
      console.log('\n✅ Dj Kesh connected successfully.\n');
    }
    if (connection === 'close' && !reconnecting) {
      const statusCode = lastDisconnect?.error?.output?.statusCode;
      const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
      if (shouldReconnect) {
        reconnecting = true;
        logger.warn('Connection closed. Reconnecting...');
        setTimeout(() => startBot().catch(err => logger.error(err)), 3000);
      } else {
        logger.error('Logged out. Remove auth_info and pair again.');
      }
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return;
    for (const message of messages) {
      try {
        await handleMessage(sock, message);
      } catch (error) {
        logger.error({ err: error }, 'Message handler failed');
      }
    }
  });

  return sock;
}

startBot().catch(error => {
  logger.fatal({ err: error }, 'Unable to start Dj Kesh');
  process.exit(1);
});
