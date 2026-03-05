import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CgGym, CgCloseO } from "react-icons/cg";

function Retrieve({ exercises, setExercises, setEditExercise }) {
const navigate = useNavigate();

const loadExercises = async () => {
const response = await fetch("/exercises");
const data = await response.json();
setExercises(data);
};

useEffect(() => {
  loadExercises();
}, []);

  const onDelete = async (_id) => {
    const res = await fetch(`/exercises/${_id}`, { method: "DELETE" });
    if (res.status === 204) {
      setExercises(exercises.filter(e => e._id !== _id));
    }
  };

  const onEdit = (exercise) => {
    setEditExercise(exercise);
    navigate("/edit");
  };

  return (
    <>
      <h2>All Exercises</h2>
      <table>
        <thead>
          <tr>
            <th>Delete</th>
            <th>Name</th>
            <th>Reps</th>
            <th>Weight</th>
            <th>Unit</th>
            <th>Date</th>
            <th>Edit</th>
          </tr>
        </thead>
        <tbody>
          {exercises.map(exercise => (
            <tr key={exercise._id}>
              <td>
                <CgCloseO onClick={() => onDelete(exercise._id)} />
              </td>
              <td>{exercise.name}</td>
              <td>{exercise.reps}</td>
              <td>{exercise.weight}</td>
              <td>{exercise.unit}</td>
              <td>{exercise.date?.split("T")[0]}</td>
              <td>
                <CgGym onClick={() => onEdit(exercise)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Retrieve;

