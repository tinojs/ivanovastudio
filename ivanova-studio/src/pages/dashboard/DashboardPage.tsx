import classes from "./DashboardPage.module.css";
import Scheduler from "../../components/Scheduler/Scheduler";
const DashboardPage = () => {
  const addNewAppointment = () => {
    console.log("Adding new appointment");
  };

  return (
    <div>
      <div className={classes.header}>
        <h1>All apointments for today</h1>
        <button onClick={addNewAppointment}>+ New appointment</button>
      </div>
      <div>
        <Scheduler />
      </div>
    </div>
  );
};
export default DashboardPage;
