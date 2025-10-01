import Appointment from "../Appointment/Appointment";

const AppointmentList = () => {
  const appointments = [
    { id: 1, time: "10:00 AM", client: "John Doe" },
    { id: 2, time: "11:00 AM", client: "Jane Smith" },
  ];
  if (appointments.length === 0) return <p>No appointments scheduled.</p>;
  return (
    <div>
      {appointments.map((currAppointmentData) => (
        <Appointment key={currAppointmentData.id} data={currAppointmentData} />
      ))}
    </div>
  );
};

export default AppointmentList;
