import { useState } from "react";
import { callTool } from "../api/wsClient.js";

export default function TodoItem({ todo, reload, onDeleted, onUpdated }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleUpdate = async () => {
    if (text.trim() === "") {
      await callTool("todo_delete", { id: todo.id });
      onDeleted(todo.id);
    } else {
      const result = await callTool("todo_update", { id: todo.id, text });
      if (result && result.todo) {
        onUpdated(result.todo);
      }
    }
    setEditing(false);
    reload();
  };

  const handleDelete = async () => {
    await callTool("todo_delete", { id: todo.id });
    onDeleted(todo.id);
    reload();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleUpdate();
    }
  };

  return (
    <div className="todo-item">
      {editing ? (
        <>
          <input
            className="todo-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <button className="todo-btn" onClick={handleUpdate}>Save</button>
          <button className="todo-btn" onClick={() => setEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <span className="todo-text">{todo.text}</span>
          <button className="todo-btn" onClick={() => setEditing(true)}>Edit</button>
          <button className="todo-btn" onClick={handleDelete}>Delete</button>
        </>
      )}
    </div>
  );
}
