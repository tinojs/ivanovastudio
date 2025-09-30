import classes from "./DashboardPage.module.css";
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
      <div></div>
    </div>
  );
};
export default DashboardPage;
