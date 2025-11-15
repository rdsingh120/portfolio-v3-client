import { FiSun } from "react-icons/fi";
import { BsMoonStars } from "react-icons/bs";
import { useGlobalContext } from "../../context/context";

const ColorMode = () => {
  const { isDarkTheme, toggleDarkTheme } = useGlobalContext();
  return (
    <button
      className={`w-10 h-10 min-w-10 min-h-8 flex items-center justify-center 
      border ${
        isDarkTheme ? "bg-[#252529] border-gray-700 hover:border-gray-500" : "bg-white border-gray-200 hover:border-gray-300"
      }  rounded-full cursor-pointer group  duration-300 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]`}
      onClick={toggleDarkTheme}
    >
      {isDarkTheme ? (
        <BsMoonStars className="w-4 h-4 text-gray-600 group-hover:text-gray-500 duration-300" />
      ) : (
        <FiSun className="w-5 h-5 text-[#3cc4b5] group-hover:text-[#1c877a] duration-300" />
      )}
    </button>
  );
};
export default ColorMode;
