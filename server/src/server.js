import { WebSocketServer } from "ws";

const todos = [];

const tools = {
  todo_create: async ({ text } = {}) => {
    if (!text) return { error: "Text is required" };
    const todo = { id: Date.now(), text };
    todos.push(todo);
    return { todo };
  },

  todo_list: async () => ({ todos }),

  todo_update: async ({ id, text }) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return { error: "Todo not found" };
    todo.text = text;
    return { todo };
  },

  todo_delete: async ({ id }) => {
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) return { error: "Todo not found" };
    const [removed] = todos.splice(index, 1);
    return { todo: removed };
  },
};

const wss = new WebSocketServer({ port: 7777 });
console.log("Todo WebSocket Server running on ws://localhost:7777");

wss.on("connection", (ws) => {

  ws.on("message", async (message) => {
    try {
      const data = JSON.parse(message.toString());
      const { tool, args, id } = data;

      if (!tools[tool]) {
        ws.send(JSON.stringify({ error: `Tool ${tool} not found`, id }));
        return;
      }

      const result = await tools[tool](args);
      ws.send(JSON.stringify({ result, id }));
    } catch (err) {
      console.error("Error handling message:", err);
      ws.send(JSON.stringify({ error: err.message }));
    }
  });

  ws.on("close", () => console.log("Client disconnected"));
});
