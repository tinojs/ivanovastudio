import { PhoneIcon, ProfileIcon } from "../../assets/icons";
import classes from "./Appointment.module.css";

interface AppointmentProps {
  data: {
    id: number;
    time: string;
    client: string;
    img?: string;
  };
}
const Appointment = ({ data }: AppointmentProps) => {
  return (
    <div className={classes.appointmentWrapper}>
      <div className={classes.clientImage}>
        {data.img ? (
          <img src="asd" alt="Client profile image" />
        ) : (
          <ProfileIcon color="#000" size={30} />
        )}
      </div>
      <div className={classes.clientData}>
        <p>{data.client}</p>
        <p>{data.time}</p>
      </div>
      <button className={classes.callBtn}>
        <PhoneIcon color="green" />
      </button>
    </div>
  );
};

export default Appointment;
