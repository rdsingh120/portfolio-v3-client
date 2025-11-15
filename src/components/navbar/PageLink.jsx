import { NavLink } from "react-router-dom";
import { useGlobalContext } from "../../context/context";

const PageLink = ({ name }) => {
  const { isDarkTheme } = useGlobalContext();

  return (
    <NavLink
      to={`/${name.toLowerCase()}`}
      className={({ isActive }) =>
        `font-medium text-sm ${isActive ? "text-[#3cc4b5]" : `${isDarkTheme ? "text-gray-300" : "text-black"}`} hover:text-[#2dceba]`
      }
    >
      {name}
    </NavLink>
  );
};
export default PageLink;
