import Row from "./Row.js";

function Table({ exercises, setExercises }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Reps</th>
          <th>Weight</th>
          <th>Unit</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {exercises.map((exercise, i) => (<Row exercise={exercise} setExercises={setExercises}
        key={i}/>
        ))}
      </tbody>
    </table>
  );
}

export default Table;