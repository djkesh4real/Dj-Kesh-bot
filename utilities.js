module.exports = {
  names: ['echo', 'calc'],
  async execute({ sock, message, jid, text, prefix }) {
    const raw = message.message?.conversation || message.message?.extendedTextMessage?.text || '';
    const command = raw.slice(prefix.length).trim().split(/\s+/)[0].toLowerCase();

    if (command === 'echo') {
      if (!text) return sock.sendMessage(jid, { text: `Usage: ${prefix}echo your message` }, { quoted: message });
      return sock.sendMessage(jid, { text }, { quoted: message });
    }

    if (command === 'calc') {
      if (!text || !/^[0-9+\-*/().%\s]+$/.test(text)) {
        return sock.sendMessage(jid, { text: `Usage: ${prefix}calc 12 * (4 + 2)\nOnly basic arithmetic is supported.` }, { quoted: message });
      }
      try {
        // Restrict input to arithmetic characters before evaluation.
        const result = Function(`"use strict"; return (${text});`)();
        if (!Number.isFinite(result)) throw new Error('Invalid result');
        return sock.sendMessage(jid, { text: `Result: ${result}` }, { quoted: message });
      } catch {
        return sock.sendMessage(jid, { text: 'I could not calculate that expression.' }, { quoted: message });
      }
    }
  }
};
