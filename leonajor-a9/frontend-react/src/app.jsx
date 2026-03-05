import './App.css';
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Retrieve from "./pages/Retrieve.jsx";
import Create from "./pages/Create.jsx";
import Edit from "./pages/Edit.jsx";

function App() {
  const [exercises, setExercises] = useState([]);
  const [editExercise, setEditExercise] = useState(null); 

  return (
    <div className="app">
      <header>
        <h1>Your Exercises</h1>
        <p>CS 290 W 25 MERN site</p>
      </header>

      <Router>
        <nav className="App-nav">
          <Link to="/">Home</Link>
          <Link to="/create">Create</Link>
        </nav>

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <Retrieve
                  exercises={exercises}
                  setExercises={setExercises}
                  setEditExercise={setEditExercise} 
                />
              }
            />
            <Route
              path="/create"
              element={<Create exercises={exercises} setExercises={setExercises}/>}
            />
            <Route
              path="/edit"
              element={<Edit editExercise={editExercise} setExercises={setExercises}/>}
            />
          </Routes>
        </main>
      </Router>

      <footer>
        <p>© 2025 Jordan Leonard</p>
      </footer>
    </div>
  );
}

export default App;


