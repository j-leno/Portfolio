import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Create() {
  const navigate = useNavigate();
  const [exercise, setExercise] = useState({
    name: "",
    reps: 0,
    weight: 0,
    unit: "kgs",
    date: ""
  });

  const setEntry = (e) => {
  const { name, value } = e.target;
  let newExercise = {
    name: exercise.name,
    reps: exercise.reps,
    weight: exercise.weight,
    unit: exercise.unit,
    date: exercise.date,
  };

  if (name === "name") newExercise.name = e.target.value;
  if (name === "reps") newExercise.reps = e.target.valueAsNumber;
  if (name === "weight") newExercise.weight = e.target.valueAsNumber;
  if (name === "unit") newExercise.unit = e.target.value;
  if (name === "date") newExercise.date = e.target.value;

  setExercise(newExercise);
};

  const submitHandler = async (e) => {
    e.preventDefault();
    const response = await fetch("/exercises", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(exercise)
    });

    if (response.status === 201) {
    const data = await response.json();
    alert(`Successfully created exercise with id = ${data._id}`);
    navigate("/");
    } else {
    alert(`Failed to create exercise, status code = ${response.status}`);
    navigate("/"); 
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <p>
        <label>Name: <input type="text" name="name" value={exercise.name} onChange={setEntry}/></label>
      </p>
      <p>
        <label>Reps: <input type="number" name="reps" value={exercise.reps} onChange={setEntry}/></label>
      </p>
      <p>
        <label>Weight: <input type="number" name="weight" value={exercise.weight} onChange={setEntry}/></label>
      </p>
      <p>
        <label>Unit: 
          <select name="unit" value={exercise.unit} onChange={setEntry}>
            <option value="kgs">kgs</option>
            <option value="lbs">lbs</option>
            <option value="miles">miles</option>
          </select>
        </label>
      </p>
      <p>
        <label>Date: <input type="date" name="date" value={exercise.date} onChange={setEntry} /></label>
      </p>
      <button type="submit">Create Exercise</button>
    </form>
  );
}

export default Create;