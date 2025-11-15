import { navLinks } from "../../assets/data/navLinks";
import { useGlobalContext } from "../../context/context";
import PageLink from "./PageLink";
const NavLinks = () => {
  const { isDarkTheme } = useGlobalContext();
  return (
    <div
      className={`flex gap-5 border  ${
        isDarkTheme ? "bg-[#252529] border-[#2f2f32]" : "bg-white border-gray-200"
      } rounded-full px-5 py-2 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]`}
    >
      {navLinks.map(({ name }) => (
        <PageLink key={name} name={name}/>
      ))}
    </div>
  );
};
export default NavLinks;
