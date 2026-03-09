import { useState } from "react";
import UserForm from "./UserForm";
import ShoppingList from "./ShoppingList";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <ShoppingList />
      <UserForm />
    </div>
  );
}

export default App;
