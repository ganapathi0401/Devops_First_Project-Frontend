import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/message")
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container">
      <h1>DevOps Demo Application</h1>

      <div className="card">
        <h2>Frontend : React</h2>
        <h2>Backend : Express.js</h2>

        <p>{message}</p>
      </div>
    </div>
  );
}

export default App;