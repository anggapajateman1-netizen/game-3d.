# LAST SURVIVOR ONLINE — Prototype 0.2

A browser-based third-person multiplayer movement prototype. This project lives in its own folder; the existing game project is untouched.

## Included
- Three.js environment with roads, buildings, trees and a follow camera.
- Human sample model loaded from Khronos glTF Sample Assets (CesiumMan); a simple fallback avatar appears if the model cannot load.
- Touch controls for Android and keyboard controls for desktop.
- Socket.IO player join/leave and position synchronization.
- Basic server-side movement validation, world bounds and a 32-player connection cap.
- Health endpoint at `/health`.
- Render Blueprint at `render.yaml` for hosting setup.

## Run locally
Requires Node.js 18+.

```sh
cd last-survivor-online
npm install
npm start
```

Open http://localhost:3000. To test multiplayer on one Wi-Fi network, open the same local server address from two devices.

## Deploy a public server
1. Push this repository to GitHub (the game folder is already committed).
2. In Render, choose **New > Blueprint** and connect this repository.
3. Render reads `last-survivor-online/render.yaml` and creates the Node web service.
4. Wait for the service to finish deploying, then open its generated HTTPS URL on two devices.
5. Check that `YOUR-RENDER-URL/health` returns JSON with `"ok": true`.

The free hosting tier, if offered to your account, may sleep when idle and can have cold starts or usage limits. Hosting availability and pricing are controlled by the provider. Never put passwords, API keys or private tokens in this repository.

## Controls
- Android: on-screen arrow buttons.
- Desktop: W/A/S/D or arrow keys.

## Current limitations
This is an early movement/networking prototype, not a finished battle royale game. It does not yet include matchmaking, player accounts, a combat loop, inventory, a safe zone, anti-cheat, polished animations, or final custom realistic human assets. The current sample model is only a placeholder for character pipeline testing. The server has not been deployed by this repository change; public multiplayer works only after the hosting steps above are completed.

## Character asset
Khronos glTF Sample Assets, CesiumMan. Check the upstream asset license before commercial redistribution.
