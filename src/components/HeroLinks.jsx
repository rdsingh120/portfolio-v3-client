import { heroLinks } from "../assets/data/heroLinks";
import { useGlobalContext } from "../context/context";

const HeroLinks = () => {
      const { isDarkTheme } = useGlobalContext();
    
  return (
    <div className="mt-5 flex gap-3">
      {heroLinks.map(({ Icon, link }) => {
        return (
          <a key={link} href={link} target="_blank" rel="noopener noreferrer" className="pointer-cursor">
            <Icon fill={`${isDarkTheme ? "#fff" : "#000"}`} className={"w-6 h-6 md:w-7 md:w-7"} />
          </a>
        );
      })}
    </div>
  );
}
export default HeroLinks