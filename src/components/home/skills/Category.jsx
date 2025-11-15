import { skills } from "../../../assets/data/skills";
import { useGlobalContext } from "../../../context/context";

const Category = ({ setTechSkills, tag }) => {
  const { isDarkTheme } = useGlobalContext();

  const filterSkills = (tag) => {
    const filteredSkills = skills.filter((skill) => skill.tag === tag);
    setTechSkills(filteredSkills);
  };
  return (
    <button
      key={tag}
      onClick={() => {
        filterSkills(tag);
      }}
      className={`btn-${tag} px-3 py-1 rounded-md text-sm md:text-base ${
        isDarkTheme ? "bg-[#3f3f46] text-gray-200 hover:bg-[#767681]" : "bg-black text-white hover:bg-gray-700"
      } duration-300`}
    >
      {tag}
    </button>
  );
};
export default Category;
