import ExerciseForm from "./ExerciseForm.jsx";

const DayPlan = ({
  day,
  exercises,
  workoutData,
  setWorkoutData,
  saveWorkout,
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6">
        <h1 className="text-3xl font-bold text-white">
          {day}
        </h1>

        <p className="text-zinc-400 mt-2">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      <ExerciseForm
        exercises={exercises}
        workoutData={workoutData}
        setWorkoutData={setWorkoutData}
        saveWorkout={saveWorkout}
      />
    </div>
  );
};

export default DayPlan;