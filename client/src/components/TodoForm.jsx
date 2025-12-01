import { useState } from "react";
import { callTool } from "../api/wsClient.js";

export default function TodoForm({ onAdded }) {
  const [text, setText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text) return;

    try {
      const result = await callTool("todo_create", { text });
      if (result && result.todo) {
        onAdded(result.todo);
        setText("");
      }
    } catch (err) {
      console.error("Error creating todo:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="New todo"
        className="todo-input"
      />
      <button type="submit" className="todo-btn">Add</button>
    </form>
  );
}
