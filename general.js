const config = require('../lib/config');

module.exports = {
  names: ['menu', 'help', 'ping', 'alive', 'owner', 'about', 'time'],
  async execute(ctx) {
    const { sock, message, jid, args, prefix } = ctx;
    const cmd = (message.message?.conversation || message.message?.extendedTextMessage?.text || '').slice(prefix.length).trim().split(/\s+/)[0].toLowerCase();

    if (cmd === 'ping') return sock.sendMessage(jid, { text: 'Pong! 🏓 Dj Kesh is active.' }, { quoted: message });
    if (cmd === 'alive') return sock.sendMessage(jid, { text: `✅ ${config.botName} is online and ready.` }, { quoted: message });
    if (cmd === 'owner') return sock.sendMessage(jid, { text: `Owner: ${config.ownerName}\nWhatsApp: wa.me/${config.ownerNumber}` }, { quoted: message });
    if (cmd === 'about') return sock.sendMessage(jid, { text: `${config.botName}\nA Node.js WhatsApp assistant.\nUse ${prefix}menu to view commands.` }, { quoted: message });
    if (cmd === 'time') return sock.sendMessage(jid, { text: `Server time: ${new Date().toLocaleString()}` }, { quoted: message });

    const menu = [
      `╭──「 ${config.botName.toUpperCase()} 」`,
      '│',
      '├─ GENERAL',
      '│  .menu / .help',
      '│  .ping',
      '│  .alive',
      '│  .owner',
      '│  .about',
      '│  .time',
      '│',
      '├─ GROUP (admin)',
      '│  .groupinfo',
      '│  .tagall [message]',
      '│  .admins',
      '│',
      '├─ UTILITIES',
      '│  .echo <text>',
      '│  .calc <expression>',
      '│',
      '╰────────────────',
      'Use commands responsibly. Respect group members and WhatsApp rules.'
    ].join('\n');
    return sock.sendMessage(jid, { text: menu }, { quoted: message });
  }
};
