import Appointment from "../Appointment/Appointment";
import classes from "./AppointmentList.module.css";
const AppointmentList = () => {
  const appointments = [
    { id: 1, time: "09:00 AM", client: "Mia White" },
    { id: 2, time: "03:30 PM", client: "Lucas Harris" },
    { id: 3, time: "07:30 PM", client: "Emily Davis" },
    { id: 4, time: "11:30 AM", client: "Jane Smith" },
    { id: 5, time: "12:00 PM", client: "Olivia Wilson" },
    { id: 6, time: "05:00 PM", client: "Lucas Harris" },
    { id: 7, time: "01:30 PM", client: "Ethan Thompson" },
    { id: 8, time: "03:00 PM", client: "James Anderson" },
    { id: 9, time: "09:30 AM", client: "Sophia Taylor" },
    { id: 10, time: "04:30 PM", client: "Mia White" },
    { id: 11, time: "12:30 PM", client: "Ava Thomas" },
    { id: 12, time: "06:00 PM", client: "James Anderson" },
    { id: 13, time: "11:30 AM", client: "Michael Johnson" },
    { id: 14, time: "05:00 PM", client: "Chris Brown" },
    { id: 15, time: "10:00 AM", client: "Chris Brown" },
    { id: 16, time: "01:00 PM", client: "Liam Miller" },
    { id: 17, time: "07:30 PM", client: "Olivia Wilson" },
    { id: 18, time: "06:00 PM", client: "Benjamin Clark" },
    { id: 19, time: "02:00 PM", client: "Lucas Harris" },
    { id: 20, time: "05:30 PM", client: "Olivia Wilson" },
    { id: 21, time: "12:00 PM", client: "Amelia Garcia" },
    { id: 22, time: "05:30 PM", client: "Sophia Taylor" },
    { id: 23, time: "04:00 PM", client: "Michael Johnson" },
    { id: 24, time: "04:30 PM", client: "Lucas Harris" },
  ];

  if (appointments.length === 0) return <p>No appointments scheduled.</p>;
  return (
    <div className={classes.appointmentsListWrapper}>
      {appointments.map((currAppointmentData) => (
        <Appointment key={currAppointmentData.id} data={currAppointmentData} />
      ))}
    </div>
  );
};

export default AppointmentList;
