import { Link } from "react-router-dom";
import { useGlobalContext } from "../../context/context";

const Avatar = ({ size = "md", styles }) => {
  const sizes = {
    sm: "w-6 h-6 min-w-6 min-h-6",
    md: "w-10 h-10 min-w-10 min-h-10",
    lg: "w-14 h-14 min-w-14 min-h-14",
    xl: "w-20 h-20 min-w-20 min-h-20",
    hero: "w-40 h-40 min-w-40 min-h-40",
  };

  const { isDarkTheme } = useGlobalContext();

  return (
    <Link to="/" className={`rounded-full p-[2px] border ${isDarkTheme ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"} ${styles}`}>
      <img src="https://www.svgrepo.com/show/384670/account-avatar-profile-user.svg" className={`rounded-full ${sizes[size]}`} alt="avatar" />
    </Link>
  );
};
export default Avatar;
