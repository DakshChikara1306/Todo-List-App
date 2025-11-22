import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  // STATES
  let [todos, setTodos] = useState([
    { task: "Sample task", id: uuidv4(), done: false }
  ]);
  let [newTodo, setNewTodo] = useState("");

  // ADD NEW TASK
  let addNewTask = () => {
    if (newTodo.trim() === "") return;

    setTodos([
      ...todos,
      { task: newTodo, id: uuidv4(), done: false }
    ]);

    setNewTodo("");
  };

  // INPUT VALUE UPDATE
  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  // DELETE TASK
  let deleteTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };

  // UPPERCASE ALL TASKS
  let updateCaseAll = () => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => ({
        ...todo,
        task: todo.task.toUpperCase()
      }))
    );
  };

  // UPPERCASE ONE TASK
  let updateCaseOne = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, task: todo.task.toUpperCase() }
          : todo
      )
    );
  };

  // MARK AS DONE
  let markAsDone = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, done: !todo.done }
          : todo
      )
    );
  };

  return (
    <div className="todo-container">
  
      {/* Input + Buttons */}
      <div className="add-form">
        <input
          type="text"
          placeholder="add a task"
          value={newTodo}
          onChange={updateTodoValue}
        />
  
        <button onClick={addNewTask}>Add Task</button>
        <button onClick={updateCaseAll}>Make All UPPERCASE</button>
      </div>
  
      <hr />
  
      <h4>Tasks Todo</h4>
  
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span className={todo.done ? "done" : ""}>{todo.task}</span>
  
            <div className="action-btns">
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                ❌ Delete
              </button>
  
              <button
                className="done-btn"
                onClick={() => updateCaseOne(todo.id)}
              >
                🔠 Uppercase
              </button>
  
              <button
                className="done-btn"
                onClick={() => markAsDone(todo.id)}
              >
                {todo.done ? "Undo" : "✅ Done"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
  
}
