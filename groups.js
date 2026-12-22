async function requireGroup(ctx) {
  if (!ctx.isGroup) {
    await ctx.sock.sendMessage(ctx.jid, { text: 'This command only works in groups.' }, { quoted: ctx.message });
    return false;
  }
  return true;
}
async function requireAdmin(ctx) {
  if (!ctx.isOwner && !ctx.isAdmin) {
    await ctx.sock.sendMessage(ctx.jid, { text: 'Only group admins can use this command.' }, { quoted: ctx.message });
    return false;
  }
  return true;
}

module.exports = {
  names: ['groupinfo', 'admins', 'tagall'],
  async execute(ctx) {
    const { sock, message, jid, text, prefix } = ctx;
    const raw = message.message?.conversation || message.message?.extendedTextMessage?.text || '';
    const cmd = raw.slice(prefix.length).trim().split(/\s+/)[0].toLowerCase();
    if (!(await requireGroup(ctx))) return;

    const metadata = await sock.groupMetadata(jid);
    const participants = metadata.participants || [];

    if (cmd === 'groupinfo') {
      const admins = participants.filter(p => p.admin).length;
      return sock.sendMessage(jid, {
        text: `Group: ${metadata.subject}\nMembers: ${participants.length}\nAdmins: ${admins}\nDescription: ${metadata.desc || 'Not set'}`
      }, { quoted: message });
    }
    if (cmd === 'admins') {
      const list = participants.filter(p => p.admin).map(p => `• @${p.id.split('@')[0]}`);
      return sock.sendMessage(jid, { text: `Group admins:\n${list.join('\n') || 'None'}`, mentions: participants.filter(p => p.admin).map(p => p.id) }, { quoted: message });
    }
    if (cmd === 'tagall') {
      if (!(await requireAdmin(ctx))) return;
      const mentions = participants.map(p => p.id);
      const lines = mentions.map(id => `• @${id.split('@')[0]}`);
      return sock.sendMessage(jid, { text: `${text || 'Attention everyone'}\n\n${lines.join('\n')}`, mentions }, { quoted: message });
    }
  }
};
