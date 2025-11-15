import { useGlobalContext } from "../context/context";

const Title = ({ title, styles }) => {
  const { isDarkTheme } = useGlobalContext();
  return <h1 className={`${isDarkTheme ? "text-[#f4f4f5]" : "text-[#27272a]"} ${styles}`}>{title}</h1>;
};
export default Title;
