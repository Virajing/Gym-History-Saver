import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const ExerciseGraph = ({ exerciseName, history }) => {
  if (!history || history.length === 0) {
    return (
      <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
        <h2 className="text-2xl font-bold text-white mb-4">
          {exerciseName}
        </h2>

        <p className="text-zinc-400 text-center py-10">
          No workout history found.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6">
      <h2 className="text-2xl font-bold text-white mb-6">
        {exerciseName}
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />

            <XAxis dataKey="date" stroke="#aaa" />

            <YAxis stroke="#aaa" />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="weight"
              name="Weight"
              stroke="#3b82f6"
              strokeWidth={3}
            />

            <Line
              type="monotone"
              dataKey="reps"
              name="Reps"
              stroke="#22c55e"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExerciseGraph;