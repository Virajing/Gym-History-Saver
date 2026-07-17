import ExerciseCard from "./ExerciseCard.jsx";

const ExerciseForm = ({
  exercises,
  workoutData,
  setWorkoutData,
  saveWorkout,
}) => {
  return (
    <div className="space-y-6">
      {exercises.length === 0 ? (
        <div className="bg-zinc-900 rounded-xl p-8 text-center border border-zinc-800">
          <p className="text-zinc-400">
            No exercises planned for today.
          </p>
        </div>
      ) : (
        exercises.map((exercise) => (
          <ExerciseCard
            key={exercise}
            exercise={exercise}
            workoutData={workoutData}
            setWorkoutData={setWorkoutData}
          />
        ))
      )}

      {exercises.length > 0 && (
        <button
          onClick={saveWorkout}
          className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 font-semibold text-white transition"
        >
          Save Workout
        </button>
      )}
    </div>
  );
};

export default ExerciseForm;