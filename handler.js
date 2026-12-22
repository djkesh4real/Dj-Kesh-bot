const config = require('./config');
const { commands } = require('../commands');

function getText(message) {
  const m = message.message || {};
  return m.conversation ||
    m.extendedTextMessage?.text ||
    m.imageMessage?.caption ||
    m.videoMessage?.caption ||
    m.documentMessage?.caption ||
    '';
}

async function handleMessage(sock, message) {
  if (!message.message || message.key.fromMe) return;

  const jid = message.key.remoteJid;
  if (!jid || jid === 'status@broadcast') return;

  const text = getText(message).trim();
  if (!text) return;

  const sender = message.key.participant || message.key.remoteJid;
  const isGroup = jid.endsWith('@g.us');
  const senderNumber = sender.split('@')[0];
  const isOwner = senderNumber === config.ownerNumber;

  if (!text.startsWith(config.prefix)) {
    if (config.autoReply) {
      const lower = text.toLowerCase();
      if (/^(hi|hello|hey|good morning|good afternoon|good evening)[!. ]*$/i.test(lower)) {
        await sock.sendMessage(jid, { text: `Hello! 👋 I'm ${config.botName}. Type ${config.prefix}menu to see my commands.` }, { quoted: message });
      }
    }
    return;
  }

  const body = text.slice(config.prefix.length).trim();
  const [rawCommand, ...args] = body.split(/\s+/);
  const commandName = (rawCommand || '').toLowerCase();
  const command = commands.get(commandName);
  if (!command) {
    await sock.sendMessage(jid, { text: `Unknown command. Type ${config.prefix}menu to see available commands.` }, { quoted: message });
    return;
  }

  let isAdmin = false;
  if (isGroup) {
    try {
      const metadata = await sock.groupMetadata(jid);
      const member = metadata.participants.find(p => p.id === sender);
      isAdmin = Boolean(member?.admin);
      const botJid = sock.user?.id?.split(':')[0] + '@s.whatsapp.net';
      const botMember = metadata.participants.find(p => p.id === botJid);
      if (botMember?.admin) message._botIsAdmin = true;
    } catch (_) {}
  }

  await command.execute({
    sock, message, jid, sender, senderNumber, args,
    text: args.join(' '), isGroup, isOwner, isAdmin,
    prefix: config.prefix, config
  });
}

module.exports = { handleMessage };
