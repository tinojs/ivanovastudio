import CalendarComp from "../../common/components/Calendar/CalendarComp";
import Dropdown from "../../common/components/Dropdown/Dropdown";

const DatePicker = () => {
  return (
    <Dropdown trigger={<button>Open Calendar</button>}>
      <CalendarComp />
    </Dropdown>
  );
};
export default DatePicker;
