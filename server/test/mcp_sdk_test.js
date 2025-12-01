import WebSocket from "ws";

const ws = new WebSocket("ws://localhost:7777");

ws.on("open", async () => {
  console.log("✅ Connected to MCP server");

  const sendTool = (tool, args = {}) => {
    return new Promise((resolve, reject) => {
      const id = Date.now() + Math.random();
      const msg = { type: "call_tool", tool, args, id };

      const onMessage = (message) => {
        try {
          const data = JSON.parse(message.toString());
          if (data.id === id) {
            ws.off("message", onMessage);
            if (data.error) return reject(data.error);
            resolve(data.result);
          }
        } catch (err) {
          reject(err);
        }
      };

      ws.on("message", onMessage);
      ws.send(JSON.stringify(msg));
    });
  };

  try {
    console.log("➡ Testing todo_create...");
    const created = await sendTool("todo_create", { text: "Test todo" });
    if (!created?.todo?.id || !created.todo.text) throw new Error("Invalid todo_create result");
    console.log("✅ todo_create result:", created);

    console.log("➡ Testing todo_list...");
    const list = await sendTool("todo_list");
    if (!Array.isArray(list.todos)) throw new Error("Invalid todo_list result");
    console.log("✅ todo_list result:", list);

    console.log("➡ Testing todo_update...");
    const updated = await sendTool("todo_update", {
      id: created.todo.id,
      text: "Updated todo",
    });
    if (updated.todo.text !== "Updated todo") throw new Error("Invalid todo_update result");
    console.log("✅ todo_update result:", updated);

    console.log("➡ Testing todo_delete...");
    const deleted = await sendTool("todo_delete", { id: created.todo.id });
    console.log("✅ todo_delete result:", deleted);

    console.log("➡ Final todo_list check...");
    const finalList = await sendTool("todo_list");
    if (finalList.todos.find(t => t.id === created.todo.id)) throw new Error("todo_delete failed");
    console.log("✅ todo_list after delete:", finalList);

    console.log("🎉 All MCP tools passed!");
  } catch (err) {
    console.error("❌ Test failed:", err);
  } finally {
    ws.close();
  }
});

ws.on("error", (err) => console.error("❌ WebSocket error:", err));
ws.on("close", () => console.log("⚠ Connection closed"));
