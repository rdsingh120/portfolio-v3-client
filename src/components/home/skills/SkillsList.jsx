import Skill from "./Skill";

const SkillsList = ({ techSkills }) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-3 lg:gap-5 mt-5">
      {techSkills.map(({ name, Icon }) => {
        return <Skill key={name} name={name} Icon={Icon} />;
      })}
    </div>
  );
};
export default SkillsList;
