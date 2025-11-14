# Redux-toolkit:

Step 1: Create a store
Step 2: Create todoSlice using createSlice
Step 3: Add reducer to the store
Step 4: Use the useDispatch with the methods like addTodo to the store with the values needed to addTodo (text) and removeTodo to the store with id of the todo want to delete.
Step 5: Use the useSelector for getting the values to show on the page.
Step 6: On the main page wrap the App in the Provider given by react-redux.

```js
// src/app/store.js

import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todo/todoSice';

export const myStore = configureStore({
  reducer: todoReducer,
});
```

---

```js
// src/features/todo/todoSice.js

import { createSlice, nanoid } from '@reduxjs/toolkit';

const initalState = {
  todos: [{ id: 1, text: 'Hello World!' }],
};

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload,
      };
      state.todos.push(todo);
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
  },
});

export const { addTodo, removeTodo } = todoSlice.actions;

export default todoSlice.reducer;
```

---

```js
// src/components/AddTodo.jsx
import React {useState} from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todo/todoSice';

function AddTodo() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    dispatch(addTodo(input));
    setInput('');
  };

  return (
    <form onSubmit={addTodoHandler}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Add Todo</button>
    </form>
  );
}
```

---

```js
// src/components/Todos.jsx
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo } from '../features/todo/todoSice';

function Todos() {
  useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <>
      <div>Todos</div>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.text}

          <button onClick={() => dispatch(removeTodo(todo.id))}>X</button>
        </li>
      ))}
    </>
  );
}
```

---

```js
// main.jsx
import { Provider } from 'react-redux';
import { myStore } from '../app/store';

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={myStore}>
    <App />
  </Provider>
);
```
