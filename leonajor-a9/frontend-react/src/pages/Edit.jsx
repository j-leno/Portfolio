import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Edit = ({ editExercise, setExercises }) => {
const navigate = useNavigate();

const [exercise, setExercise] = useState({
    name: editExercise.name,
    reps: editExercise.reps,
    weight: editExercise.weight,
    unit: editExercise.unit,
    date: editExercise.date?.split("T")[0] || ""
  });

const setEntry = (e) => {
 const { name } = e.target;
  let exerciseList = {
    ...exercise};
  
  if (name === "name") exerciseList.name = e.target.value;
  if (name === "reps") exerciseList.reps = e.target.valueAsNumber;
  if (name === "weight") exerciseList.weight = e.target.valueAsNumber;
  if (name === "unit") exerciseList.unit = e.target.value;
  if (name === "date") exerciseList.date = e.target.value;

  setExercise(exerciseList);
};

  const submitHandler = async (e) => {
    e.preventDefault();

    const res = await fetch(`/exercises/${editExercise._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(exercise)
    });

    if (res.status === 200) {
    alert(`Successfully updated exercise with id = ${editExercise._id}`);      
    setExercises(prev =>
  prev.map(e => {
    if (e._id === editExercise._id) {
      let editedExercise = {
      ...e} 
      if (exercise.name) editedExercise.name = exercise.name;
      if (exercise.reps !== undefined) editedExercise.reps = exercise.reps;      
      if (exercise.weight !== undefined) editedExercise.weight = exercise.weight;
      if (exercise.unit) editedExercise.unit = exercise.unit;
      if (exercise.date) editedExercise.date = exercise.date;
      return editedExercise;
    }
    return e; 
  })
);
      navigate("/");
    } else {
      alert(`Failed to update exercise with id = ${editExercise._id}, status code = ${res.status}`);
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <p>
        <label>Name:
          <input type="text" name="name" value={exercise.name} onChange={setEntry}/>
        </label>
      </p>
      <p>
        <label>Reps:
          <input type="number" name="reps" value={exercise.reps} onChange={setEntry}/>
        </label>
      </p>
      <p>
        <label>Weight:
          <input type="number" name="weight" value={exercise.weight} onChange={setEntry}/>
        </label>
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
        <label>Date:
          <input type="date" name="date" value={exercise.date} onChange={setEntry} />
        </label>
      </p>
      <button type="submit">Update Exercise</button>
    </form>
  );
};

export default Edit;


