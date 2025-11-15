import { navLinks } from "../../assets/data/navLinks";
import { useGlobalContext } from "../../context/context";
import PageLink from "../navbar/PageLink";

const Footer = () => {
    const currenDate = new Date();
    const {isDarkTheme} = useGlobalContext()
    
  return (
    <div className={`flex flex-col gap-2 md:flex-row justify-between items-center px-16 py-10 border-t ${isDarkTheme ? "border-gray-800" : "border-gray-200"}`}>
      <div className="flex gap-5">
        {navLinks.map(({ name }) => {
          return <PageLink key={name} name={name} />;
        })}
      </div>
      <p>{`© ${currenDate.getFullYear()} Ripudaman Singh. All rights reserved.`}</p>
    </div>
  );
};
export default Footer;
