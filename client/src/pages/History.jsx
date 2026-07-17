import { useEffect, useState } from "react";
import CalendarView from "../components/CalendarView.jsx";

const History = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [history, setHistory] = useState({});
  const [workout, setWorkout] = useState(null);

  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("history")) || {};

    setHistory(savedHistory);
  }, []);

  useEffect(() => {
    const key = selectedDate.toISOString().split("T")[0];

    setWorkout(history[key] || null);
  }, [selectedDate, history]);

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">

      <h1 className="text-3xl font-bold text-white">
        Workout History
      </h1>

      <CalendarView
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />

      {!workout ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center">
          <p className="text-zinc-400">
            No workout found for this day.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {Object.entries(workout).map(([exercise, value]) => (
            <div
              key={exercise}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-5"
            >
              <h2 className="text-xl font-semibold text-white mb-4">
                {exercise}
              </h2>

              <div className="space-y-2">
                {value.sets.map((set, index) => (
                  <div
                    key={index}
                    className="flex justify-between bg-zinc-800 rounded-lg p-3"
                  >
                    <span className="text-zinc-300">
                      Set {index + 1}
                    </span>

                    <span className="text-zinc-400">
                      {set.weight} kg × {set.reps} reps
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;