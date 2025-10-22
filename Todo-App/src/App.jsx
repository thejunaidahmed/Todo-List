import { useState } from 'react';
import './App.css'
import TodoList_Items from './components/TodoList_Items';

function App() {

  const [todoList, setTodoList] = useState([]);

  const saveTodoList = (event) => {
    event.preventDefault();
    let todo = event.target.todo.value;

    if (!todoList.includes(todo)) {

      if (todo === "") {
        alert("Please enter a valid task.");
      }
      else {
        setTodoList([...todoList, todo])
        event.target.todo.value = "";
      }
    }
    else {
      alert("This task already exists in the list.");
    }
  }

  return (
    <div>
      <h1><span className="logo-icon">📝</span> ToDo List</h1>

      <form onSubmit={saveTodoList}>
        <input type="text" name='todo' placeholder="Add a new task" />
        <button type="submit">Add</button>
      </form>

      <div className='list'>
        <ul>
          {todoList.map((todo, index) => {
            return (
              <div key={index}>
                <TodoList_Items value={todo} indexNum={index} todoList={todoList} setTodoList={setTodoList} />
              </div>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default App
