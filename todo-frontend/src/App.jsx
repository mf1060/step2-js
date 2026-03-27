import React, { useState, useEffect } from 'react';

function App() {
  const [todos, setTodos] = useState([])
  const [task, setTask] = useState('');
  const API_URL = 'http://localhost:5000/todos';

  useEffect(() => {
    //Fetches data from the server and 
    //sets the todo items.
    fetch(API_URL)
    .then(res => res.json())
    .then(data => setTodos(data));
  }, []);

  //Helper function to refresh the todo list.
  //Fetches the data from the server and
  //sets the todo itmes.
  const refreshTodos = () => {
    fetch(API_URL)
    .then(res => res.json())
    .then(data => setTodos(data));
  }

  //Uses a POST request to add todo items
  //Adds the new todo item to the todo item list. 
  const addTodo = () => {
    fetch(API_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({task, completed: false})
    })
    .then(res=> res.json())
    .then(newTodo => setTodos([...todos, newTodo]));
  };


  //Uses a DELETE request to remove a todo item by id. 
  //Filters the deleted item out of the todo list.
  const deleteTodo = (id) => {
    fetch(`${API_URL}/${id}`, {method: 'DELETE'})
    .then(() => setTodos(todos.filter(t => t.id !== id )));
  };

  //Function to enable one to change the name of the todo item.
  const askEdit = (id) => {
    //Asks the user the new name for the todo item
    const newTask = prompt("Edit Name:")
    //Uses a PATCH request to update the name of the item by id.
    fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({task: newTask})
        //Refreshes the todo list.
    }).then(() => refreshTodos());

}

// Function to completion/uncomplete a todo item using a PATCH request.
  const complete = (id, completed) => {
    fetch(`${API_URL}/${id}`, {
       method: 'PATCH',
       headers: {
            'Content-Type': 'application/json',
        },
       body: JSON.stringify({completed: !completed})
       //Refreshes the todo list.
    }).then(() => refreshTodos());
  }

  //The following uses Bootstrap to style the list.
  //list-group is used to style the list of items, reference: https://getbootstrap.com/docs/5.0/components/list-group/
  //btn is used to style buttons, reference: https://getbootstrap.com/docs/4.0/components/buttons/
  //Each list item has a different background color, reference: https://getbootstrap.com/docs/4.0/utilities/colors/
  
  //<del> tag is used to show whether an item has been completed, reference: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/del 
  return (
    <>
      <div>
        <h1>To-Do List</h1>
        
        <ul className="list-group">
          {todos.map(t => (

            <li key={t.id} className='p-3 mb-2 bg-light text-dark'>
              
              {t.completed ? <span><del>{t.task}</del></span> : <span>{t.task}</span>}
              
              <button className="btn btn-danger" onClick={() => deleteTodo(t.id)}>Delete</button>
              <button className="btn btn-warning" onClick={() => askEdit(t.id)}>Edit</button>
              <button className="btn btn-success"  onClick={() => complete(t.id, t.completed)}>{t.completed ? "Undo": "Complete"}</button>
            </li>
          ))}
        </ul>
        <input value={task} onChange={(e) => setTask(e.target.value)} /> 
        <button onClick={addTodo}>Add New Task</button>
      </div>
      
    </>
  )
}

export default App
