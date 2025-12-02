// mock-ws.js
// Simple mock WebSocket server to simulate the ESP for frontend testing
const WebSocket = require('ws');
const port = process.env.MOCK_WS_PORT || 8081;
const wss = new WebSocket.Server({ port: parseInt(port, 10) });

console.log(`Mock WS server listening on ws://localhost:${port}`);

wss.on('connection', (ws) => {
  console.log('Client connected');
  let motorOn = false;
  let speed = 50;

  const sendState = () => {
    ws.send(`state:${motorOn ? 'on' : 'off'},speed:${speed}`);
  };

  sendState();

  ws.on('message', (msg) => {
    const s = msg.toString();
    console.log('Received:', s);
    if (s === 'on') motorOn = true;
    else if (s === 'off') motorOn = false;
    else if (s.startsWith('speed:')) {
      const n = parseInt(s.split(':')[1], 10);
      if (!isNaN(n)) speed = Math.max(0, Math.min(100, n));
    }
    sendState();
  });

  ws.on('close', () => console.log('Client disconnected'));
});
