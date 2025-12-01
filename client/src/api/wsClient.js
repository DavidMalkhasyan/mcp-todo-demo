let ws;
let isConnected = false;
const messageQueue = [];
const callbacks = {};

function connect() {
  ws = new WebSocket("ws://localhost:7777");

  ws.onopen = () => {
    isConnected = true;

    while (messageQueue.length > 0) {
      const { msg, resolve, reject } = messageQueue.shift();
      sendMessage(msg, resolve, reject);
    }
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.id && callbacks[data.id]) {
        callbacks[data.id](data.result);
        delete callbacks[data.id];
      }
    } catch (err) {
      console.error("Error parsing WebSocket message:", err);
    }
  };

  ws.onclose = () => {
    console.warn("WebSocket closed, reconnecting in 1s...");
    isConnected = false;
    setTimeout(connect, 1000);
  };

  ws.onerror = (err) => {
    console.error("WebSocket error:", err);
  };
}

function sendMessage(msg, resolve, reject) {
  try {
    const id = Date.now() + Math.random();
    msg.id = id;
    callbacks[id] = resolve;
    ws.send(JSON.stringify(msg));
  } catch (err) {
    reject(err);
  }
}

export function callTool(toolName, args) {
  return new Promise((resolve, reject) => {
    const msg = { type: "call_tool", tool: toolName, args };

    if (isConnected) {
      sendMessage(msg, resolve, reject);
    } else {
      messageQueue.push({ msg, resolve, reject });
    }
  });
}

connect();
