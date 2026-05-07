import React from "react";
import {useState} from "react";

function App() {
  const [name, setName] = useState("");

  return (
    <div>
      <h1>Enter Your Name:</h1>

      <input type="text" placeholder="Type your name : " value={name} onChange={(e) => setName(e.target.value)}/>

      <h2>Your Name:</h2>
      <p>{name}</p>
    </div>
  );
}

export default App;