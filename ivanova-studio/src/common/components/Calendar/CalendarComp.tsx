import Calendar from "react-calendar";
import classes from "./CalendarComp.module.css";
const CalendarComp = () => {
  return (
    <div className={classes.calendarWrapper}>
      <Calendar className={classes.calendarStyle} />
    </div>
  );
};

export default CalendarComp;
