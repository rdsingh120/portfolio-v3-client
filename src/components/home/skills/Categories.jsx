import { skills } from "../../../assets/data/skills";
import { useGlobalContext } from "../../../context/context";
import Category from "./Category";

const Categories = ({ setTechSkills }) => {
  const tags = [...new Set(skills.map((skill) => skill.tag))];

  return (
    <div className="flex flex-wrap gap-2 justify-center items-center">
      {tags.map((tag) => {
        return <Category key={tag} tag={tag} setTechSkills={setTechSkills} />;
      })}
    </div>
  );
};
export default Categories;
