# MCP Todo Demo

This is a minimal MCP server and MCP-UI client demo, built as a test exercise.  
It implements four MCP tools for managing todos:

- `todo_create` — create a new todo
- `todo_list` — list all todos
- `todo_update` — update an existing todo
- `todo_delete` — delete a todo

The project demonstrates a working MCP server and a simple client UI interacting with it via WebSocket.

## Features

- Fully functional MCP server using Node.js and `ws`
- Simple MCP-UI client to create, list, update, and delete todos
- Manual WebSocket test client to verify all MCP tools
- Ready to run on Linux

## Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/mcp-todo-demo.git
cd mcp-todo-demo
