module.exports = {
  botName: process.env.BOT_NAME || 'Dj Kesh',
  ownerName: process.env.OWNER_NAME || 'Dj Kesh',
  ownerNumber: (process.env.OWNER_NUMBER || '2347068424809').replace(/\D/g, ''),
  prefix: process.env.PREFIX || '.',
  autoReply: String(process.env.AUTO_REPLY || 'true').toLowerCase() === 'true'
};
