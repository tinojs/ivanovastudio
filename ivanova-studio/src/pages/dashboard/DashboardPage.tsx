import MainPage from "../MainPage.tsx";

import AppointmentList from "../../components/AppointmentList/AppointmentList.tsx";

const DashboardPage = () => {
  return (
    <MainPage title="Today's Work">
      <AppointmentList />
    </MainPage>
  );
};
export default DashboardPage;
