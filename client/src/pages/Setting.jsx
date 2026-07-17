import { useEffect, useState } from "react";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const defaultPlan = {
  Monday: [],
  Tuesday: [],
  Wednesday: [],
  Thursday: [],
  Friday: [],
  Saturday: [],
  Sunday: [],
};

const Settings = () => {
  const [plan, setPlan] = useState(defaultPlan);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("plan"));

    if (saved) {
      setPlan(saved);
    } else {
      localStorage.setItem("plan", JSON.stringify(defaultPlan));
    }
  }, []);

  const addExercise = (day) => {
    const name = prompt(`Exercise for ${day}`);

    if (!name || name.trim() === "") return;

    const updated = {
      ...plan,
      [day]: [...plan[day], name],
    };

    setPlan(updated);
    localStorage.setItem("plan", JSON.stringify(updated));
  };

  const deleteExercise = (day, index) => {
    const updated = {
      ...plan,
      [day]: plan[day].filter((_, i) => i !== index),
    };

    setPlan(updated);
    localStorage.setItem("plan", JSON.stringify(updated));
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-white">
        Workout Plan
      </h1>

      {days.map((day) => (
        <div
          key={day}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-5"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-white">
              {day}
            </h2>

            <button
              onClick={() => addExercise(day)}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white"
            >
              + Add Exercise
            </button>
          </div>

          {plan[day].length === 0 ? (
            <p className="text-zinc-500">
              No exercises added.
            </p>
          ) : (
            <div className="space-y-3">
              {plan[day].map((exercise, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-zinc-800 rounded-lg px-4 py-3"
                >
                  <span className="text-white">
                    {index + 1}. {exercise}
                  </span>

                  <button
                    onClick={() =>
                      deleteExercise(day, index)
                    }
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Settings;