import { useEffect, useState } from "react";
import DayPlan from "../components/DayPlan.jsx";

const defaultPlan = {
  Monday: [],
  Tuesday: [],
  Wednesday: [],
  Thursday: [],
  Friday: [],
  Saturday: [],
  Sunday: [],
};

const Home = () => {
  const [plan, setPlan] = useState(defaultPlan);
  const [todayExercises, setTodayExercises] = useState([]);
  const [workoutData, setWorkoutData] = useState({});

  const dayName = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });

  const todayDate = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const savedPlan = localStorage.getItem("plan");

    if (savedPlan) {
      const parsed = JSON.parse(savedPlan);
      setPlan(parsed);

      setTodayExercises(parsed[dayName] || []);
    } else {
      localStorage.setItem("plan", JSON.stringify(defaultPlan));
    }
  }, []);

  useEffect(() => {
    const history =
      JSON.parse(localStorage.getItem("history")) || {};

    if (history[todayDate]) {
      setWorkoutData(history[todayDate]);
    }
  }, []);

  const saveWorkout = () => {
    const history =
      JSON.parse(localStorage.getItem("history")) || {};

    history[todayDate] = workoutData;

    localStorage.setItem(
      "history",
      JSON.stringify(history)
    );

    alert("Workout Saved!");
  };

  return (
    <div className="max-w-5xl mx-auto p-6">

      <DayPlan
        day={dayName}
        exercises={todayExercises}
        workoutData={workoutData}
        setWorkoutData={setWorkoutData}
        saveWorkout={saveWorkout}
      />

    </div>
  );
};

export default Home;