import { useNavigate } from "react-router-dom";

function Row({ exercise, setExercises }) {
  const navigate = useNavigate();

  const submitHandler = async () => {
    const res = await fetch(`/exercises/${exercise._id}`, { method: "DELETE" });
    if (res.status === 204) {
      setExercises(prev => prev.filter(e => e._id !== exercise._id));
    }
  };

  return (
    <tr>
      <td>{exercise.name}</td>
      <td>{exercise.reps}</td>
      <td>{exercise.weight}</td>
      <td>{exercise.unit}</td>
      <td>{exercise.date?.split('T')[0]}</td>
      <td>
      <button onClick={(e) => {e.preventDefault(); navigate(`/edit/${exercise._id}`);}} >Edit</button>        
      <button onClick={(e) => {e.preventDefault(); submitHandler();}}>Delete</button>     
      </td>
    </tr>
  );
}

export default Row;