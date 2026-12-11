# LAST SURVIVOR ONLINE — Prototype 0.1

Browser-based third-person multiplayer movement prototype. This is a new folder; the existing Street Racing game is untouched.

## Included
- Three.js real-time environment with roads, buildings, trees and follow camera.
- Human character model loaded from the Khronos glTF Sample Assets (CesiumMan); a temporary fallback is used only if the model cannot load.
- Mobile touch controls and keyboard controls.
- Socket.IO synchronizes player positions and rotations between connected clients.
- Player join/leave and connection status.

## Run locally
Requires Node.js 18+.

```sh
cd last-survivor-online
npm install
npm start
```

Open http://localhost:3000. For online play across separate networks, deploy this Node.js app to a host supporting persistent WebSocket connections, then open its URL on each device.

## Current limitations
This is an early multiplayer movement prototype, not a finished Free Fire-scale game. It does not yet include matchmaking, authentication, combat, inventory, anti-cheat, safe-zone logic, or final bespoke realistic character assets. A public online server must be deployed before players on separate networks can meet.

## Controls
- Android: on-screen arrow buttons.
- Desktop: W/A/S/D or arrow keys.

## Character asset
Khronos glTF Sample Assets, CesiumMan. Check the upstream asset license before commercial redistribution.
