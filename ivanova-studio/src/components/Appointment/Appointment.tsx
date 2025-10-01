interface AppointmentProps {
  data: {
    id: number;
    time: string;
    client: string;
  };
}
const Appointment = ({ data }: AppointmentProps) => {
  return (
    <div>
      <p>
        {data.time} - {data.client}
      </p>
    </div>
  );
};

export default Appointment;
