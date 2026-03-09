import { useState } from "react";
import UserForm from "./UserForm";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <UserForm />
    </div>
  );
}

export default App;
