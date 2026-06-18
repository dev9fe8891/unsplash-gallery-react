import { BsFillSunFill, BsFillMoonFill } from "react-icons/bs";
import { useAppContext } from "./context";

function ThemeToggle() {
  const { isDarkMode, setIsDarkMode } = useAppContext();

  return (
    <button onClick={() => setIsDarkMode(!isDarkMode)}>
      {isDarkMode ? <BsFillSunFill /> : <BsFillMoonFill />}
    </button>
  );
}

export default ThemeToggle;
