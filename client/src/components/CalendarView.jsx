import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const CalendarView = ({ selectedDate, setSelectedDate }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">

      <Calendar
        value={selectedDate}
        onChange={setSelectedDate}
        className="rounded-lg border-none w-full"
      />

    </div>
  );
};

export default CalendarView;