import { useState } from "react";
import { skills } from "../../../assets/data/skills";
import Categories from "./Categories";
import SkillsList from "./SkillsList";
import Title from "../../Title";
import Section from "../../Section";

const Skills = () => {
  const [techSkills, setTechSkills] = useState(skills.filter((skill) => skill.tag === "Backend"));
  return (
    <Section>
      <Title title={"Tech Skills"} styles={"text-center mb-3 md:mb-5 lg:mb-8 text-xl md:text-2xl lg:text-3xl font-semibold"} />
      <Categories setTechSkills={setTechSkills} />
      <SkillsList techSkills={techSkills} />
    </Section>
  );
};
export default Skills;
