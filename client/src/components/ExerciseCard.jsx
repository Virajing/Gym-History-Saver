import { useState } from "react";
import { Link } from "react-router-dom";

const ExerciseCard = ({
  exercise,
  date,
  workoutData,
  setWorkoutData,
}) => {
  const existingSets =
    workoutData?.[exercise]?.sets || [
      {
        weight: "",
        reps: "",
      },
    ];

  const [sets, setSets] = useState(existingSets);

  const handleChange = (index, field, value) => {
    const updated = [...sets];
    updated[index][field] = value;

    setSets(updated);

    setWorkoutData((prev) => ({
      ...prev,
      [exercise]: {
        sets: updated,
      },
    }));
  };

  const addSet = () => {
    const updated = [
      ...sets,
      {
        weight: "",
        reps: "",
      },
    ];

    setSets(updated);

    setWorkoutData((prev) => ({
      ...prev,
      [exercise]: {
        sets: updated,
      },
    }));
  };

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 shadow-lg">

      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold text-white">
          {exercise}
        </h2>

        <Link
          to={`/details/${encodeURIComponent(exercise)}`}
          className="text-blue-500 hover:text-blue-400 text-sm"
        >
          Show Details
        </Link>
      </div>

      <div className="space-y-4">
        {sets.map((set, index) => (
          <div
            key={index}
            className="grid grid-cols-3 gap-3 items-end"
          >
            <span className="text-zinc-400">
              Set {index + 1}
            </span>

            <input
              type="number"
              placeholder="Weight"
              value={set.weight}
              onChange={(e) =>
                handleChange(index, "weight", e.target.value)
              }
              className="bg-zinc-800 rounded-lg px-3 py-2 text-white outline-none border border-zinc-700 focus:border-blue-500"
            />

            <input
              type="number"
              placeholder="Reps"
              value={set.reps}
              onChange={(e) =>
                handleChange(index, "reps", e.target.value)
              }
              className="bg-zinc-800 rounded-lg px-3 py-2 text-white outline-none border border-zinc-700 focus:border-blue-500"
            />
          </div>
        ))}
      </div>

      <button
        onClick={addSet}
        className="mt-5 w-full bg-blue-600 hover:bg-blue-700 transition rounded-lg py-2 text-white font-medium"
      >
        + Add Set
      </button>
    </div>
  );
};

export default ExerciseCard;