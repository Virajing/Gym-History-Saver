import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import ExerciseGraph from "../components/ExerciseGraph.jsx";

const Details = () => {
  const { exercise } = useParams();

  const exerciseName = decodeURIComponent(exercise);

  const graphData = useMemo(() => {
    const history =
      JSON.parse(localStorage.getItem("history")) || {};

    const dates = Object.keys(history).sort();

    const data = [];

    dates.forEach((date) => {
      const workout = history[date];

      if (!workout[exerciseName]) return;

      const sets = workout[exerciseName].sets || [];

      let maxWeight = 0;
      let maxReps = 0;

      sets.forEach((set) => {
        const weight = Number(set.weight);
        const reps = Number(set.reps);

        if (weight > maxWeight) maxWeight = weight;
        if (reps > maxReps) maxReps = reps;
      });

      data.push({
        date,
        weight: maxWeight,
        reps: maxReps,
      });
    });

    return data;
  }, [exerciseName]);

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">

      <Link
        to="/"
        className="inline-block bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-lg"
      >
        ← Back
      </Link>

      <ExerciseGraph
        exerciseName={exerciseName}
        history={graphData}
      />

    </div>
  );
};

export default Details;