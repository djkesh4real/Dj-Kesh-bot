const fs = require('fs');
const path = require('path');

const commands = new Map();
const directory = __dirname;

for (const file of fs.readdirSync(directory).filter(name => name.endsWith('.js') && name !== 'index.js')) {
  const loaded = require(path.join(directory, file));
  for (const name of loaded.names || [loaded.name]) {
    if (name) commands.set(name.toLowerCase(), loaded);
  }
}

module.exports = { commands };
