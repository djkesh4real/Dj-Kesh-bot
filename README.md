# Dj Kesh WhatsApp Bot

A starter WhatsApp bot using Node.js and the Baileys library.

## Included commands

- `.menu`, `.help`, `.ping`, `.alive`, `.owner`, `.about`, `.time`
- `.echo <text>`, `.calc <arithmetic expression>`
- Group commands: `.groupinfo`, `.admins`, `.tagall <message>`
- Basic greeting auto-reply

## Requirements

- Node.js 20 or newer
- A WhatsApp account you are authorized to connect
- A persistent disk/volume for `auth_info` when deploying

## Run locally

1. Install Node.js 20+.
2. Extract this project and open a terminal in its folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and check the settings.
5. Run `npm start`.
6. Follow the pairing instructions printed by Baileys if your setup requests them.

### Pairing code note

This starter uses Baileys' multi-file authentication and does not request a pairing code automatically. To add phone-number pairing, use the official Baileys `requestPairingCode` flow after the socket has initialized, and enter your own WhatsApp number in international format. Never share the pairing code or the `auth_info` folder with anyone.

## Deploy to Railway

1. Push the project to a GitHub repository.
2. Create a Railway project from that repository.
3. Add the variables from `.env.example` in Railway's Variables tab.
4. Attach a persistent volume and mount it at `/app/auth_info`.
5. Deploy using `npm start`.

`app.json` is included as a readable app manifest. Railway deployment is configured in `railway.json`; Railway does not use `app.json` as its deployment configuration.

## Important

- Baileys is an unofficial WhatsApp Web integration. WhatsApp may change its protocol or restrict accounts using unofficial automation.
- Keep the bot account under your control and follow WhatsApp's terms and applicable law.
- Do not use automation to spam, harass, scrape private content, or bypass privacy settings.
- This is a starter project, not a claim that every feature in other bots is included.
- Do not commit `.env`, `auth_info/`, API keys, or session files to GitHub.
