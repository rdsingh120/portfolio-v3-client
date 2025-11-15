import { useGlobalContext } from "../../../context/context";

const Skill = ({name, Icon}) => {
      const { isDarkTheme } = useGlobalContext();
    
  return (
    <div
      className={`flex flex-col justify-center items-center gap-5 w-24 h-28 md:w-28 md:h-32 border ${
        isDarkTheme ? "border-gray-700 bg-[#252529] hover:bg-[#565660]" : "border-gray-200 bg-[#f3f4f6] hover:bg-[#b8babe]"
      } rounded-lg`}
      key={name}
    >
      <h2 className={`${isDarkTheme ? "text-gray-300" : "text-gray-700"} text-sm md:text-base`}>{name}</h2>
      <Icon className={"w-8 h-8 md:w-10 md:h-10"} fill={`${isDarkTheme ? "#fff" : ""}`} />
    </div>
  );
}
export default Skill