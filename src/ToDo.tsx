import { Component } from "react";

interface ToDoState {
  todos: { id: number; text: string; done: boolean }[];
  newId: Date;
}

class ToDo extends Component<{}, ToDoState> {
  constructor(props: any) {
    super(props);
    this.state = {
      todos: JSON.parse(localStorage.getItem("todo") || "[]"),
      newId: new Date(),
    };
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleDone = this.handleDone.bind(this);
  }

  handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const inputElement = e.currentTarget.elements[0] as HTMLInputElement;
    const newTodo = {
      id: this.state.newId,
      text: inputElement.value,
      done: false,
    };
    if (inputElement.value.trim() == "") {
      return;
    }
    const storedTodos = localStorage.getItem("todo");
    const parsedTodos = storedTodos ? JSON.parse(storedTodos) : [];
    const updatedTodos = [...parsedTodos, newTodo];
    this.setState(() => ({
      todos: updatedTodos,
      newId: new Date(),
    }));
    localStorage.setItem("todo", JSON.stringify(updatedTodos));
    e.currentTarget.reset();
  }
  handleDone(id: number) {
    const storedTodos = localStorage.getItem("todo");
    const parsedTodos = storedTodos ? JSON.parse(storedTodos) : [];
    const updatedTodos = parsedTodos.map((todo: any) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
    this.setState({ todos: updatedTodos });
    localStorage.setItem("todo", JSON.stringify(updatedTodos));
  }
  handleRemoveCompleted = () => {
    const storedTodos = localStorage.getItem("todo");
    const parsedTodos = storedTodos ? JSON.parse(storedTodos) : [];
    const updatedTodos = parsedTodos.filter((todo: any) => !todo.done);
    this.setState({ todos: updatedTodos });
    localStorage.setItem("todo", JSON.stringify(updatedTodos));
  };
  handleEdit(id: number, newText: string) {
    const storedTodos = localStorage.getItem("todo");
    const parsedTodos = storedTodos ? JSON.parse(storedTodos) : [];
    const updatedTodos = parsedTodos.map((todo: any) =>
      todo.id === id ? { ...todo, text: newText } : todo,
    );
    this.setState({ todos: updatedTodos });
    localStorage.setItem("todo", JSON.stringify(updatedTodos));
  }
  render() {
    return (
      <div>
        <h1>Class To Do Component</h1>
        <button onClick={() => localStorage.clear()}>
          Clear Local Storage
        </button>
        <form onSubmit={this.handleSubmit}>
          <input type="text" placeholder="Enter a new task" />
          <button type="submit">Add Task</button>
        </form>
        <div>
          <h2>ToDo List</h2>
          <form>
            <ul>
              {this.state.todos.map((todo) => (
                <li key={todo.id}>
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => this.handleDone(todo.id)}
                  />
                  <input
                    type="text"
                    id={`todo-${todo.id}`}
                    value={todo.text}
                    onChange={(e) => {
                      const newText = e.target.value;
                      this.handleEdit(todo.id, newText);
                    }}
                  />
                </li>
              ))}
            </ul>
            <button onClick={this.handleRemoveCompleted}>
              Remove completed items
            </button>
          </form>
        </div>
      </div>
    );
  }
}

export default ToDo;
