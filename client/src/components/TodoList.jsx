import TodoItem from "./TodoItem.jsx";

export default function TodoList({ todos, reload, onDeleted, onUpdated }) {
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          reload={reload}
          onDeleted={onDeleted}
          onUpdated={onUpdated}
        />
      ))}
    </div>
  );
}
